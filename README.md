# The Trust Protocol: B2B edition

A concept demo for **banks, brokers and insurers** in India. It shows what one cloned-voice call costs, then replays the same call with a NeuroCall-style live signal. Inspired by [Neural Defend](https://neuraldefend.com/). Built for The Next Bet × Neural Defend.

Designed and built by **Vansh**. A concept project, not an official Neural Defend product.

## Modules
- **Home (B2B):** sector switch (bank / broker / insurer), live NeuroCall signal, Podonos proof (99.93%, 3 vs 224 wrong calls), loss calculator, call-flow fit, "Book a 15-minute demo".
- **Call Simulator:** Arjun Mehta's cloned-voice bank call (realistic AI voice), branching answers, outcome screen, *Replay with NeuroCall*.
- **Fraud Scenarios:** six business call patterns (CEO fraud, account takeover, fake support, digital arrest, colleague request, a genuine call), all unlocked.
- **Voice Test, Forensics (NeuroDetect), Visual KYC (NeuroVerify), Threat Intel, Platform.**

See `B2B-CHANGES.md` for the full change list.

### Original game modes (some now hidden from the menu)
- **Call Rush (arcade):** run around a pixel town (WASD/arrows), take ringing calls (Space), block scams (J/K), dodge voice-clone ghosts, grab NeuroCall shields.
- **Banking Trust Simulator:** a branching bank-impersonation call, plus a *Replay with NeuroCall* protected run.
- **Trust Arena:** 11 story calls (family emergency, CEO fraud, digital arrest, fake KBC lottery, celebrity clones…), a 30-second test, a daily challenge, and Replay & Learn.
- **Voice Reality:** a real human recording vs an AI voice, blind A/B test.
- **Voice Studio:** record or upload your own voice for any caller line.
- **Digital Forensics, Visual Reality, Reality Observatory, Neuro Power-ups, Dashboard, Leaderboard, Finale.**

## Deploy (GitHub Pages)
The root `index.html` is the finished site in one file, so nothing needs building to deploy:
**GitHub → Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Run and build locally
```bash
npm install
npm run dev      # opens http://localhost:5173/dev.html
npm run build    # builds dev.html into one file and copies it over index.html
```
`dev.html` is the Vite source entry. `index.html` is the built output, so don't edit it by hand.

## Tech
React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide, Web Audio API, Canvas 2D. Builds to one HTML file via `vite-plugin-singlefile`.

## Credits and licences
- Human voice clips: [LJ Speech Dataset](https://keithito.com/LJ-Speech-Dataset/), public domain (LibriVox readings by Linda Johnson).
- AI caller voices: generated with [Kokoro-82M](https://github.com/hexgrad/kokoro) (Apache-2.0).
- Statistics: FBI IC3 2024 Internet Crime Report; McAfee "Beware the Artificial Impostor" (2023).
- Neural Defend product information is summarised from neuraldefend.com (Dec 2026).
- All scenarios, people, banks and case files are fictional. Simulated detections are labelled in-game.
