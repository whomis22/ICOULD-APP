# I COULD

An everyday AI assistant. Paste a message and get three ways to reply, or snap your homework and understand it step by step. Minimal, all black and white, with light and dark modes.

Built with Expo (React Native, SDK 58) and Claude (`claude-opus-5-5`).

## Run it

```bash
npm install
npx expo start          # press i (iOS simulator), a (Android) or w (web)
```

Open it on your phone with Expo Go by scanning the QR code.

Without an API key the app runs in **demo mode** and returns sample answers, so you can click through every screen for free.

### Turn on real answers

Create a file called `.env.local` in this folder:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get a key at https://console.anthropic.com (this is a paid, usage-billed account). Restart `npx expo start`. The key is only read by the server routes in `src/app/api/`, so it is never bundled into the app.

## What's inside

| Path | What it does |
| --- | --- |
| `src/app/index.tsx` | **Reply** tab: paste a message, pick where it's going and the tone, optionally say what you want to get across, get a quick read plus 3 reply options with Copy buttons. |
| `src/app/learn.tsx` | **Learn** tab: take or upload a photo of homework (or type the question), pick level and "Explain it" or "Hints only", get a simple explanation, steps, a hidden answer and a practice question. |
| `src/app/api/reply+api.ts`, `learn+api.ts` | Server routes that validate input and call Claude (or return demo answers). |
| `src/lib/claude.server.ts` | Prompts, JSON schemas (structured outputs) and the Claude calls. Refusals fall back automatically. |
| `src/components/ui.tsx` | The black-and-white design kit: Screen, Chips, Button, Card, Input, CopyButton. |
| `src/constants/theme.ts` | Colour, spacing and radius tokens for light and dark. |

See `PLAN.md` for the MVP plan and roadmap.
