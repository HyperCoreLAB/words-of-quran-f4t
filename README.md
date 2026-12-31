# কুরআনের শব্দাবলি (Words of Quran) — Free4Talk External App

A bilingual (Bangla + English) multi-user Free4Talk External App for collaborative Quranic Arabic vocabulary study.

## Features
- **Synchronized PDF Book Viewer (PDF.js):** Host-controlled page sync, Level 1 & Level 2 book switcher with cover art, live UDP laser pointer, shared bookmarks, classroom signals (`✋ ✅ ❓ 👏`), and a "Open Local PDF" picker.
- **Public-Domain Quranic Vocabulary Flashcards:** 120 high-frequency Quranic Arabic words with harakat, Bangla pronunciation, Bangla & English meanings, category/level filters, and live room mastery voting.
- **Live Multiplayer Quiz:** Host-run timed rounds (`Arabic → Meaning` and `Meaning → Arabic`) with speed + streak scoring and a real-time room scoreboard using Free4Talk profile iframes.

## Free4Talk Compliance Checklist
- `index.html` and exact `48 × 48` px `icon.png` at app root.
- Validates `event.source === window.parent` and `event.origin === 'https://www.free4talk.com'` (or `http://localhost:6969` in local dev).
- Registers `message` listener before sending `{ cmd: 'READY' }` once; initializes after receiving `READY`.
- Uses `external-app-client.html` sandboxed iframes for participant names & avatars (zero personal data collected).
- Deterministically elects an Acting Host if `OWNER` leaves.
- Automatically mutes all audio when `DISPLAY_MODE === 'MINIMIZED'`.
- Non-commercial (no ads, no tracking, no monetization).

> **Copyright Note (Rule 4):** Before publishing to the **public** Free4Talk External App Store, ensure you have written authorization from the author/publisher for any copyrighted PDFs in `books/`. Without permission, remove `books/level-1.pdf` and `books/level-2.pdf` before publishing — the app's **Flashcards**, **Live Quiz** (public-domain dataset), and **Open Local PDF** viewer continue working seamlessly.

## Test in Free4Talk Developer Mode
1. Push this folder to a public GitHub repository and enable **GitHub Pages**.
2. Open any Free4Talk room with `?app-store-dev=true`, e.g.:
   `https://www.free4talk.com/room/abcde?app-store-dev=true`
3. Open **App Store → Add New App** and enter your GitHub Pages URL.

## Publish Request Template (`free4talk.help@gmail.com`)
Subject: `Request to Publish an External App on Free4Talk`

```text
App Name: Words of Quran
App Description: Study Words of Quran (কুরআনের শব্দাবলি) together with synced PDF reading, bilingual Bangla/English flashcards, and live room quizzes.

GitHub Username: <your-github-username>
GitHub Repository: <your-repository>
App Path: <path-to-this-folder>

Contact Email: <your-email>
```
