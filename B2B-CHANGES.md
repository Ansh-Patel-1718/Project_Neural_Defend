# B2B rework: what changed and where

The goal: turn The Trust Protocol from a consumer game into a B2B demo that a bank, broker or insurer buyer can use in a meeting. It follows The Next Bet brief: the use case, the buyer, the cost of one call, how NeuroCall fits, and one clear next step.

`index.html` at the repo root (the live site) already has **every** change below. The source files in this repo have the changes marked ✅. The ones marked ✏️ live in `src/components/` and `src/lib/` files that weren't in the upload. Apply them there, then run `npm run build`; it updates the root `index.html` automatically.

## ✅ Already in the source

| File | Change |
|---|---|
| `src/components/B2BHome.tsx` (new) | New home page: sector switch (bank / broker / insurer), live NeuroCall signal, proof row (99.93%, 3 vs 224), loss calculator, call-flow steps, module cards, "Book a 15-minute demo" |
| `src/App.tsx` | `lobby` route renders `<B2BHome />`. Achievement pop-ups removed. B2B footer and "How it works" copy |
| `src/index.css` | Pixel "block theme" replaced with an enterprise theme, plus the home page styles |
| `src/lib/audioIndicator.ts` (new) + `src/main.tsx` | Shows "🔊 Caller is speaking" while a caller clip plays. If the browser blocks autoplay, it shows a "Tap to hear the caller" button |
| `dev.html` | Vite source entry (was `index.html`), with the B2B title and description |
| `voice-arjun-*.mp3` | New realistic AI voice for Arjun Mehta (Kokoro `am_michael`, phone-line filtered): `n1`, `trustA`, `askB`, `proof` |

## Call Simulator: now from the bank agent's side

The banking scenario is rewritten. **You are the agent on Meridian Bank's premier line.** "Arjun Mehta", a cloned premier customer, asks for a mobile-number change and then an urgent ₹18.5 lakh RTGS. The full scenario object is in `banking-scenario-agent.js`; paste it over the `banking` scenario in the scenario data file. Arjun's four lines (`n1`, `trustA`, `askB`, `proof`) are newly recorded in the `voice-arjun-*.mp3` files.

Other copy changes in the live build:
- **Simulator header:** "The call your agents can't afford to get wrong."
- **Briefing:** "A premier customer calls your desk. Or something that sounds exactly like him."
- **Outcome:** "THE CLONE GOT THROUGH." The cost screen shows "Cost of one wrong call": RTGS ₹18.5L + investigation ₹1.2L + compensation ₹2.5L = ₹22.2L to the bank, as illustrative figures.
- **Tip cards:** written for agents ("Verify on a channel you control", "Never pair a detail change with a payment").
- **Continue button:** "Try the fraud scenarios".

## After every call: "What if Neural Defend had been running?"
- **After every outcome, safe ones included (except the genuine-call scenario):** the result screen offers **Replay with NeuroCall**. If you hung up or verified, it reads "You caught it this time. What if Neural Defend had been running?"
- **After the protected replay:** a black banner, "Put NeuroCall on your real calls", links to **neuraldefend.com**.
- **Home page:** the proof-numbers row is removed.

## Look
- **NeuroCall-recommended choice:** in the protected replay, the safe choice uses `className={protectedMode && choice.verify ? "choice nd-safe" : "choice"}`, which makes it solid green. It also shows a "NeuroCall recommends" tag in place of the small shield icon.
- **Hang up button:** in the call screen, give the "Hang up now" button `className="nd-hangup self-start"`, with the end-call handset icon and the label "Hang up". It renders as a red pill like a phone app; the styles are in `src/index.css`.
- **Theme:** white and minimal, with black and grey text and Inter throughout (`src/index.css`).
- **Navbar:** stays fixed at the top while you scroll. The fix is `body { overflow-x: clip }`, because `overflow-x: hidden` was breaking `position: sticky`.

## ✏️ To apply in the missing files

1. **Navbar fix (the "Lobby only on half screen" bug)** in `GameNavigation.tsx`. The desktop list never included the lobby; only the mobile menu added it. Make one shared list and use it for both menus:
   ```ts
   const NAV = [
     { r: 'lobby', label: 'Home' }, { r: 'banking', label: 'Call Simulator' }, { r: 'arena', label: 'Fraud Scenarios' },
     { r: 'voice', label: 'Voice Test' }, { r: 'forensics', label: 'Forensics' }, { r: 'visual', label: 'Visual KYC' },
     { r: 'observatory', label: 'Threat Intel' }, { r: 'technology', label: 'Platform' },
   ];
   ```
   In the mobile menu, replace `[{ r: 'lobby', label: 'Lobby' }, ...NAV, { r: 'dashboard', label: 'Dashboard' }]` with `NAV`. Remove the rank/XP button (the one with `aria-label="Dashboard"`).
2. **Sound on by default** in `lib/store.ts`. Set the default to `settings: { sound: true, ... }`. In the load function, change `t.settings.sound = false` to `t.settings.sound = true; t.settings.voice = true;`.
3. **Business scenarios only, all unlocked** in the Trust Arena data and component:
   - Filter the scenario list to drop `family`, `courier`, `superstar`, `celebinvest` and `kbc`.
   - Set the lock flag to `false` (it's currently `K > 0 && !done(prev)`).
   - Remove the "Tip: finish the Banking Trust Simulator…" line.
   - Header: label `Module 02 · Fraud Scenarios`, sub `Six call patterns that hit banks, brokers and insurers, all unlocked for team training.`
4. **Banking simulator** in `BankingSimulator.tsx`:
   - Title: `The call your customers get in your bank's name.`
   - Sub: `Play the customer on a cloned-voice impersonation call, see what it costs, then replay it with a NeuroCall-style signal running. Use it to brief agents and fraud teams. Every number, code and account is fictional.`
   - The "continue" button goes straight to `go('arena')`, with no power-up unlock.
5. **Labels:** change every `Game mode 0X ·` to `Module 0X ·`, and `Back to lobby` to `Back to home`.
6. **Arjun's voice:** in the file that holds the pre-recorded clip map (`"banking:n1": "data:audio/mpeg;base64,…"`), replace the four `banking:*` clips with the files in the `voice-arjun-*.mp3` files.
7. **Voice fallback** in the call screen. Where a clip is played with `new Audio(clip)`: if `play()` rejects or the clip errors, call `it.speak(line, caller.voice, …)`, so the caller is never silent.

Hidden from the menu but still reachable by URL: `#/rush`, `#/powerups`, `#/studio`, `#/leaderboard`, `#/dashboard`.
