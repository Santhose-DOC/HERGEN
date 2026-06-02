# HERGEN CARS 🚗💨
### Luxury Hypercars — Cinematic Scroll-Driven Automotive Website

> A fully immersive, scroll-controlled cinematic experience inspired by premium Lamborghini-style automotive campaigns. Built with pure HTML, CSS, Vanilla JavaScript, and Express.js.

---

## ✨ Features

- 🎬 **Scroll-driven video playback** — video scrubs frame-by-frame as you scroll
- 🖤 **Matte-black luxury aesthetic** — warm amber cinematic lighting
- 📖 **4 cinematic text chapters** — POWER · DESIGN · VELOCITY · HERGEN
- ⏳ **Elegant loading screen** — animated HERGEN wordmark with progress bar
- 📊 **Amber scroll progress bar** — glowing right-side vertical indicator
- 🖱️ **Custom amber cursor** — lagging ring + dot effect
- 🔚 **Cinematic fade to black** — dramatic ending sequence
- 📱 **Fully responsive** — works on all screen sizes
- 🔗 **Social media footer** — Instagram · Facebook · LinkedIn

---

## 🗂️ Project Structure

    hergen-cars/
    ├── server.js              ← Express.js static server (port 3000)
    ├── package.json
    ├── .gitignore
    └── public/
        ├── index.html         ← Full cinematic website (single file)
        └── image-final.mov    ← Your cinematic video (not included in repo)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher

### Installation

1. Clone the repository

        git clone https://github.com/YOUR_USERNAME/hergen-cars.git

2. Navigate into the project

        cd hergen-cars

3. Install dependencies

        npm install

### Add your video

Place your cinematic video file inside the `public/` folder:

    public/image-final.mov

> Supports `.mov` and `.mp4` (H.264 recommended for best browser compatibility)

### Run the server

    node server.js

Open your browser at → **http://localhost:3000**

---

## 🎬 How the Experience Works

| Scroll Position | Experience |
|---|---|
| 0% | HERGEN loading screen fades out |
| 6% – 28% | **POWER** panel fades in (bottom left) |
| 31% – 52% | **DESIGN** panel fades in (bottom right) |
| 55% – 76% | **VELOCITY** panel fades in (center) |
| 79% – 95% | **HERGEN** panel fades in (center) |
| 92% – 100% | Cinematic fade to black |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure & semantic markup |
| CSS3 | Luxury styling, animations, transitions |
| Vanilla JavaScript | Scroll-driven video, RAF loop, panel transitions |
| Express.js | Static file server |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Black | `#030303` |
| Amber Accent | `#c8822a` |
| Amber Glow | `#e8a040` |
| Display Font | Cormorant Garamond (200–400) |
| Body Font | Inter (100–300) |

---

## ⬆️ Push to GitHub

    git remote add origin https://github.com/YOUR_USERNAME/hergen-cars.git
    git branch -M main
    git push -u origin main

> Replace `YOUR_USERNAME` with your actual GitHub username.  
> Create the repo first at [github.com/new](https://github.com/new) before pushing.

---

## 📄 License

© 2025 Hergen Cars. All Rights Reserved.
