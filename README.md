# Bleepy 🎧

A cute pixel-art MP3 player built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

Comes preloaded with:
- Justin Bieber ft. Nicki Minaj — Beauty And A Beat
- Kendrick Lamar & SZA — All The Stars
- Natasha Bedingfield — Pocketful of Sunshine

You can also drag-and-drop or click **"+ Add songs"** to add your own MP3s.

## How to run it in Visual Studio Code

**Option 1 — Live Server extension (easiest)**
1. Open this folder in VS Code (`File > Open Folder...`).
2. Install the **"Live Server"** extension by Ritwick Dey (from the Extensions panel).
3. Right-click `index.html` in the file explorer and choose **"Open with Live Server"**.
4. It opens in your browser at `http://127.0.0.1:5500`.

**Option 2 — npm script**
1. Open this folder in VS Code.
2. Open a terminal (`` Ctrl+` ``) and run:
   ```
   npm start
   ```
3. This spins up a local server and opens the app in your browser automatically (requires [Node.js](https://nodejs.org) installed).

**Option 3 — just open the file**
You can also just double-click `index.html` to open it directly in a browser — everything works the same way, since there's no backend involved.

## Project structure
```
bleepy-web/
├── index.html        # Page markup
├── style.css          # Pixel-art styling
├── script.js          # Player logic (play/pause/next/prev/playlist/drag-drop)
├── package.json        # Optional npm start script
├── songs/              # Preloaded MP3s
└── *.png                # Cover art & button icons
```
