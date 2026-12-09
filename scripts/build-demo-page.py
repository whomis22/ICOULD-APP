"""
Build the shareable demo of I COULD: one self-contained HTML page that runs the whole app
in demo mode (no server, no AI key). Used for the "I COULD demo" artifact link.

    python3 scripts/build-demo-page.py [output.html]

It copies the project to a temp folder, switches the web build to a single page with one
bundle, exports with EXPO_PUBLIC_DEMO_ONLY=1, and inlines the script, styles and the two
fonts the app uses.
"""
import base64
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist-demo', 'index.html'))
FONTS = ('PlayfairDisplay_600SemiBold.', 'Ionicons.')


def build(work):
    skip = shutil.ignore_patterns('node_modules', 'dist', 'dist-demo', '.git', '.expo')
    shutil.copytree(ROOT, work, ignore=skip, dirs_exist_ok=True)
    os.symlink(os.path.join(ROOT, 'node_modules'), os.path.join(work, 'node_modules'))
    app_path = os.path.join(work, 'app.json')
    app = json.load(open(app_path))
    app['expo']['web']['output'] = 'single'
    app['expo']['plugins'] = [
        ['expo-router', {'asyncRoutes': {'web': False}}] if p == 'expo-router' else p for p in app['expo']['plugins']
    ]
    json.dump(app, open(app_path, 'w'), indent=2)
    env = {**os.environ, 'EXPO_PUBLIC_DEMO_ONLY': '1', 'CI': '1'}
    subprocess.run(['npx', 'expo', 'export', '-p', 'web', '--clear', '--output-dir', 'dist'], cwd=work, env=env, check=True)
    return os.path.join(work, 'dist')


def inline(dist):
    html = open(os.path.join(dist, 'index.html')).read()
    (js_path,) = glob.glob(os.path.join(dist, '_expo/static/js/web/entry-*.js'))
    js = open(js_path).read()
    css = ''.join(open(p).read() for p in glob.glob(os.path.join(dist, '_expo/static/css/*.css')))

    def font(match):
        rel = match.group(1)
        if not any(k in rel for k in FONTS):
            return match.group(0)
        data = base64.b64encode(open(os.path.join(dist, rel.lstrip('/')), 'rb').read()).decode()
        return f'"data:font/ttf;base64,{data}"'

    js = re.sub(r'"(/assets/[^"]+\.ttf)"', font, js)
    assert js.count('data:font/ttf') == len(FONTS), 'font paths in the bundle changed'
    js = js.replace('</script', '<\\/script')

    # The artifact viewer serves the page under its own path; the router expects to start at "/".
    boot = "<script>try { history.replaceState(null, '', '/'); } catch (e) {}</script>"
    meta = ('<meta name="claude:search" content="A clickable demo of the I COULD iPhone app: an everyday AI '
            'assistant with a lavender design. Try onboarding, reply suggestions, writing help, thinking tools, '
            'homework help, chat, history and settings. Answers are sample demo answers.">')
    html = re.sub(r'<link rel="icon"[^>]*>', '', html)
    html = re.sub(r'<link rel="preload"[^>]*>\s*', '', html)
    html = re.sub(r'<link rel="stylesheet"[^>]*>', lambda _: f'<style>{css}</style>', html)
    html = re.sub(r'<script src="[^"]+" defer></script>', '', html)
    html = html.replace('<meta httpEquiv="X-UA-Compatible" content="IE=edge" />', '')
    html = html.replace('<title>I COULD</title>', f'<title>I COULD demo</title>\n{meta}\n{boot}')
    html = html.replace('</body>', '<script>' + js + '</script>\n</body>')
    lines = html.split('\n', 1)
    return '<!DOCTYPE html>\n' + (lines[1] if lines[0].lower().startswith('<!doctype') else html)


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as tmp:
        page = inline(build(os.path.join(tmp, 'app')))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, 'w').write(page)
    print(f'wrote {OUT} ({len(page.encode()) // 1024} KB)')
