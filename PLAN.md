# I COULD: MVP plan

## Goal
One simple app that helps people (1) reply to messages and emails and (2) understand their homework. Minimal, premium, black and white.

## Stack
- **App:** Expo + React Native + Expo Router (one codebase for iPhone, Android and web).
- **AI:** Claude (`claude-opus-5-5`) through the official Anthropic SDK, called only from server routes so the API key stays private. Structured JSON outputs so the UI always gets clean options and steps.
- **Hosting (later):** Expo API routes deploy to EAS Hosting, or any Node host.

## MVP (built now)
1. **Reply** - paste a message; choose channel (Text, Email, Work chat, Social DM) and tone; optional "what I want to say"; get a one-line read of the message and 3 different reply options with Copy.
2. **Learn** - photo (camera or library) or typed question; level (Primary to Adult learner); "Explain it" or "Hints only"; get a simple explanation, steps, a tap-to-reveal answer and a "your turn" practice question.
3. **Design** - black and white only, follows the phone's light/dark setting.
4. **Demo mode** - works with no API key so it can be tried for free.

## Next (in order)
1. **Share sheet**: share a screenshot or text from any app straight into I COULD (needs a development build, not Expo Go).
2. **History**: keep recent replies and lessons on the device.
3. **Accounts + limits**: sign in, free tier with daily limits, paid plan (needs auth and payments providers).
4. **iPhone keyboard extension**: generate replies inside WhatsApp, iMessage, etc. (native Swift target; biggest piece of work).
5. **More helpers**: write an email from scratch, rewrite/shorten my message, help me decide, summarise a document.
6. **Safety**: age-appropriate settings for younger learners, rate limiting and abuse checks on the server.

## Costs to decide on before launch
- Anthropic API usage (pay per request).
- Apple Developer Program ($99/yr) and Google Play ($25 once) to publish.
- Optional: EAS (builds/hosting) paid plans.
