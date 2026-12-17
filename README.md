# ANI — Personal Portfolio (`portfolio-ani`)

Personal, recruiter-facing developer portfolio for **Aniruddha Nitin Gujar (Ani)** — Full Stack Developer & Engineering Student at Xavier Institute of Engineering, Mumbai.

<p align="center">
  <img src="public/images/ani-head.png" alt="Ani 3D Cyberfunk Portrait" width="240" />
</p>

## ✨ Highlights & Sections

1. **Hero (`HI, I'M ANI`)** — 3D parallax portrait, Three.js orbital rings & star field (`HeroAmbientCanvas`), `OPEN TO INTERNSHIPS` badge, and `EXPLORE MY WORK` CTA.
2. **01 · ABOUT** — Personal story, interactive **WHAT I LIKE** cluster (`drawing`, `character design`, `pixel art`, `music`, `gaming`, `building things`, `creative experiments`, `exploring new technologies`), and scroll-reactive 3D sculptures (`AboutSculpturesCanvas`).
3. **02 · PROJECTS** — Horizontal 3D perspective rail with keyboard/touch/mouse detail modal (`ProjectModal`):
   - **01 · CLAYBOUND** — Custom Three.js 10 FPS stop-motion claymation diorama (`ClayboundPreviewCanvas`) · [Live](https://claybound-game.vercel.app/)
   - **02 · SAPLING GROOVE** — Cyber-botanical focus sanctuary & Pomodoro app · [Live](https://sapling-groove.vercel.app) · [GitHub](https://github.com/aniruddhangujar/sapling-groove)
   - **03 · LUXURY HOTEL** — Hospitality web experience · [Live](https://abc-hotel-udaipur.web.app/)
   - **04 · COUNSELDESK** — Legal practice management SaaS · [Live](https://counseldesk-silk.vercel.app) · [GitHub](https://github.com/aniruddhangujar/counseldesk)
   - **05 · STIX AI STUDIO** — AI sticker character generator · [Live](https://stickerscharactergenerator.vercel.app) · [GitHub](https://github.com/aniruddhangujar/stickers_character_generator)
   - **06 · CIVICLENS AI** — Multimodal civic infrastructure intelligence · [GitHub](https://github.com/aniruddhangujar/civiclens)
4. **03 · MY JOURNEY** — Ascending glowing cyan-to-violet SVG timeline with scroll-reactive 3D sculptures (`JourneySculpturesCanvas`) and **Mini Ani**, a custom pixel-art character (`MiniAniSprite`) traveling along the SVG path via `getPointAtLength()` through 3 milestones:
   - `2023–2026` · M. H. Saboo Siddik Polytechnic, Mumbai — Diploma in Computer Engineering (`89.71%`)
   - `June 2 – August 29, 2025` · Hertzsoft Technologies Pvt. Ltd. — MSBTE Implant Training Intern (*Star Performer & Outstanding Contributor*)
   - `2026–2029` · Xavier Institute of Engineering, Mumbai — B.E. Electronics and Computer Engineering (`IN PROGRESS` · `YOU ARE HERE`)
5. **04 · SKILLS (`MY TOOLKIT`)** — Interactive filterable chips split into **Used in My Projects**, **Learned in Coursework** (`Java`, `C`, `C++`), and **Currently Learning / Exploring**.
6. **05 · BUILDING NOW** — Live snapshot of active builds, learning focus, and explorations.
7. **06 · CONTACT (`FIND ME ELSEWHERE.`)** — LinkedIn, GitHub, one-click copy Email, and Sapling Groove.

## 🖼️ Project Previews

| Claybound | Sapling Groove | Luxury Hotel |
| :---: | :---: | :---: |
| <img src="public/assets/claybound/placeholder.svg" alt="Claybound" width="260" /> | <img src="public/images/project-sapling.png" alt="Sapling Groove" width="260" /> | <img src="public/assets/hotel/placeholder.svg" alt="Luxury Hotel" width="260" /> |

| CounselDesk | Stix AI Studio | CivicLens AI |
| :---: | :---: | :---: |
| <img src="public/images/project-counseldesk.png" alt="CounselDesk" width="260" /> | <img src="public/images/project-stix.png" alt="Stix AI Studio" width="260" /> | <img src="public/images/project-civiclens.png" alt="CivicLens AI" width="260" /> |

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **3D & Motion:** Three.js, React Three Fiber, Drei, GSAP + ScrollTrigger, Lenis
- **Testing:** Playwright (`tests/portfolio.spec.ts`)

## 🚀 Local Development

```bash
npm install
npm run dev
npm run build
```

To run the Playwright E2E suite:

```bash
npm install -D @playwright/test
npx playwright install chromium
npm run test:e2e
```
