# 💖 Romantic Birthday Surprise Website (V2)

> A state-of-the-art, interactive birthday celebration web application featuring cinematic micro-animations, multi-step reveals, 3D CSS effects, custom HTML5 Canvas particle engines, and a responsive glassmorphism aesthetic.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-birthday--v2--eta.vercel.app-ff69b4?style=for-the-badge&logo=vercel)](https://birthday-v2-eta.vercel.app/)
[![License: Personal](https://img.shields.io/badge/License-Personal-blueviolet?style=for-the-badge)](LICENSE)

---

## 🌐 Live Demo & Preview

👉 **[Experience the Live Surprise Here →](https://birthday-v2-eta.vercel.app/)**

![Birthday Surprise Live Demo Preview](assets/images/demo.png)

---

## 🌟 Overview

This project is a romantic, personalized digital birthday experience designed to surprise your special someone. Instead of a static webpage, it presents an interactive journey—from unwrapping an initial gift box and turning on fairy lights to lighting cake candles, reading dynamic typewriter love letters, exploring interactive memory timelines, and launching celebratory confetti cannons.

Built with **100% Vanilla HTML5, CSS3, and modern JavaScript (ES6+)**—no heavy frameworks or build steps required.

---

## ✨ Features & Experiences

### 🎁 1. Cinematic Loading & Unboxing (Phase 0)
- **Heartbeat Gift Box**: Soft pulsing heart loader with an "Open My Gift 🎁" CTA.
- **Smooth Transition**: Fades seamlessly into the primary hero celebration with particle physics initialization.

### 🎮 2. Interactive Phase Controller (Phase 1)
A guided, step-by-step controller that unlocks the celebration sequentially:
1. 💡 **Turn On Lights**: Dim overlay brightens into a warm glow as fairy string lights power on.
2. 🎵 **Play Music**: Plays romantic background music with multi-track fallback handling.
3. 🎀 **Decorate**: Unfurls the "HAPPY BIRTHDAY" hanging letter banner and decorative polaroid frames.
4. 🎈 **Fly Balloons**: Floats colorful personalized balloons across the viewport with gentle sway physics.
5. 🎂 **Serve Cake**: Displays an interactive 3D layer cake modal.
6. 🕯️ **Light Candle**: Flickering animated flame lights up with an invitation to make a wish and blow it out.
7. 💌 **A Letter For You**: Opens an animated wax-sealed envelope.

### 🌸 3. Dual Custom Canvas Particle Physics
- **Rose Petals & Floating Hearts Engine**: Canvas 2D engine creating falling curved rose petals and upward-drifting translucent hearts with realistic sway and rotation.
- **Celebratory Confetti Cannon**: Burst physics with gravity, air drag, 3D rotation, and color variety triggered on special moments.

### 💌 4. Animated Typewriter Love Letter
- **Wax-Sealed Envelope**: Realistic envelope flap unfolding animation.
- **Typewriter Effect**: Characters type out dynamically with natural pauses on punctuation (`.`, `!`, `?`).

### ⏳ 5. Real-Time Countdown Hero
- Precision countdown timer calculating remaining Days, Hours, Minutes, and Seconds to the birthday date.
- Floating photo frames with gentle swing animations.

### 📖 6. Memory Story Timeline
- Chronological milestone timeline with glassmorphic cards and photo cards showcasing special memories together.

### 🃏 7. 3D "Reasons Why I Love You" Flip Cards
- 6 interactive cards featuring 3D perspective flip animations (`transform: rotateY(180deg)`) on hover or tap.

### 💖 8. "My Promises To You" Interactive List
- Romantic promise checklist with animated heart checkboxes and interactive strike-through completion.

### 📸 9. Polaroid & Masonry Photo Gallery with Lightbox
- High-aesthetic photo wall.
- **Full-Screen Lightbox**: Supports image zoom, caption display, keyboard navigation (`Esc`, `←`, `→`), and backdrop click-to-close.

### 🎁 10. The Grand Finale & Secret Easter Egg
- **Final Present Box**: Interactive 3D box lid unboxing leading to a celebration letter and a burst of colorful confetti.
- **"Click if you miss me ❤️" Button**: Floating trigger that displays an emotional toast notification and a burst of heart particles.

---

## 📂 Project Structure

```text
birthday-V2/
├── assets/
│   ├── images/
│   │   ├── gallery/          # Masonry gallery images (1.jpg – 12.jpg)
│   │   ├── timeline/         # Memory timeline images (1.jpg – 4.jpg)
│   │   ├── demo.png          # Live preview showcase screenshot
│   │   ├── hero-bg.jpg       # Hero banner background
│   │   └── person.png        # Floating portrait photo
│   └── music/
│       ├── bg-music.mp3      # Primary background audio track
│       └── README.md         # Music folder specifications
├── index.html                # Semantic HTML5 layout & interactive markup
├── script.js                 # Interaction engine, Canvas particle systems & state machine
├── style.css                 # Design system, glassmorphism tokens, keyframe animations
└── README.md                 # Project documentation
```

---

## 🛠️ Technology Stack

- **HTML5**: Semantic elements, accessible ARIA attributes, structured metadata, and OpenGraph tags.
- **CSS3**:
  - CSS Custom Properties (Design Tokens & Color Harmony)
  - Glassmorphism (`backdrop-filter: blur()`)
  - 3D Transforms (`perspective`, `rotateY`, `transform-style: preserve-3d`)
  - Keyframe micro-animations (heartbeat, glow pulse, swing, candle flicker)
  - Responsive layout (Flexbox, CSS Grid, media queries, `env(safe-area-inset)`)
- **JavaScript (ES6+)**:
  - HTML5 Canvas 2D Rendering Context
  - Web Animations API & `requestAnimationFrame`
  - Audio playback handling with graceful error recovery
  - DOM Event Listeners & State Machine orchestration
- **Google Fonts**: *Playfair Display*, *Outfit*, *Inter*, and *Dancing Script*.

---

## 🚀 Quick Start

### Option 1: Direct File Open
Simply double-click `index.html` or open it in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a Local Server (Recommended for audio autoplay support)

Using **VS Code**:
- Install the **Live Server** extension.
- Right-click `index.html` → **Open with Live Server**.

Using **Node.js**:
```bash
npx serve .
```

Using **Python**:
```bash
# Python 3
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

Using **PHP / Laragon / XAMPP**:
- Place the folder in your web directory (e.g. `www/` or `htdocs/`) and visit `http://localhost/birthday-V2`.

---

## ⚙️ How to Personalize

To customize this website for your partner:

### 1. Update Names & Greetings
- **`index.html`**:
  - Update `<title>` and `<meta>` tags (lines 7–15).
  - Modify `[Your Name]` placeholders (or names) in the hero subtext, letter signature, and finale.
- **`script.js`**:
  - Change the `letterText` inside `CONFIG` (around line 11).
  - Update names inside `balloonTexts` (around line 413).

### 2. Set the Birthday Target Date
In `script.js` (line 10), change the date string:
```javascript
const CONFIG = {
  targetBirthday: new Date('July 30, 2026 00:00:00').getTime(),
  // ...
};
```
Also update the date badge in `index.html` (line 87).

### 3. Replace Photos & Backgrounds
Simply replace the image files in `assets/images/` with your own photos while keeping the filenames, or update the `src` attributes in `index.html`:
- `assets/images/hero-bg.jpg` — Main backdrop
- `assets/images/person.png` — Hero portrait / floating photo
- `assets/images/timeline/` — Photos for each milestone (`1.jpg` to `4.jpg`)
- `assets/images/gallery/` — Photos for the memories gallery (`1.jpg` to `12.jpg`)

### 4. Change Background Music
Place your desired romantic song in `assets/music/bg-music.mp3`.
> **Tip:** Keep the file size under 4MB for fast loading on mobile devices.

### 5. Custom Color Theme
Adjust color tokens in `style.css` under `:root`:
```css
:root {
  --primary: #E84393;        /* Main romantic accent */
  --primary-hover: #c82373;
  --secondary: #FD9E63;      /* Warm peach */
  --accent: #FDCB6E;         /* Golden glow */
  --dark: #2D1B4E;           /* Deep elegant plum */
  --bg: #FFF5F0;             /* Soft blush cream */
  --bg-darker: #FFEBE1;
}
```

---

## 📱 Mobile & Responsive Support

- **Mobile First**: Fluid scaling for screens from 320px up to 4K displays.
- **Touch-Optimized**: 44px+ minimum tap target sizes and removed 300ms tap delay.
- **Safe Area Insets**: Compatible with iPhone notches and modern dynamic bars (`env(safe-area-inset-bottom)`).
- **Smooth Scrolling**: Native smooth-scrolling with a floating "Scroll to Top" button.

---

## 🌐 Free Deployment Guide

Deploy and share your surprise site in under 2 minutes:

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Repository Settings** → **Pages**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save**—your site is live at `https://<username>.github.io/<repo-name>/`.

### Vercel / Netlify
1. Drag and drop the project folder directly into [Netlify Drop](https://app.netlify.com/drop) or import from GitHub into [Vercel](https://vercel.com).
2. Enjoy instant SSL and ultra-fast global CDN delivery.

---

## 📄 License

This project is created for personal, romantic, and educational use. Feel free to customize and share it to make someone's day truly unforgettable! ❤️
