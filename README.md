# Pooja — A Scrapbook of Us ♡

A romantic, interactive React + Vite digital scrapbook built with GSAP ScrollTrigger, Lenis smooth scrolling, handcrafted botanical SVGs, and tactile vintage diary details.

## Opening in VS Code

1. Open VS Code and go to **File → Open Folder...**
2. Select **`c:\Users\HP\Desktop\pooja`**.
3. Open a VS Code terminal (`Ctrl + \``) and run:
   ```powershell
   npm.cmd run dev
   ```
   *(Or press **`Ctrl + Shift + B`** to run the included VS Code task, or **`F5`** to launch it directly in Edge/Chrome.)*
4. Open the URL shown in the terminal (by default `http://127.0.0.1:5173/` or `http://localhost:5173/`).

## Personalising Your Scrapbook

- **Text, Chapters, Letter, Reasons & Start Date:**
  Edit [`src/config/scrapbookData.js`](src/config/scrapbookData.js).
  - Set `RELATIONSHIP_START_DATE` to your real date in `'YYYY-MM-DD'` format (for example `'2024-02-14'`).
  - Personalise the story chapters, card notes, love letter paragraphs, and surprise messages.
- **Your Photographs:**
  Replace the starter images inside `public/images/` with your own photos keeping the filenames:
  - `public/images/photo1.jpg`
  - `public/images/photo2.jpg`
  - `public/images/photo3.jpg`
  - `public/images/photo4.jpg`
  - `public/images/photo5.jpg`
  - `public/images/photo6.jpg`

## Project Structure

- `src/components/Navbar.jsx` — Floating chapter navigation & motion accessibility toggle
- `src/components/ScrollStem.jsx` — Growing flower stem scroll-progress indicator
- `src/components/Hero.jsx` — Full-screen scrapbook cover with opening animation
- `src/components/Introduction.jsx` — Progressive word-by-word scroll reveal
- `src/components/Story.jsx` — Pinned chapter book transitions
- `src/components/Gallery.jsx` — Staggered Polaroids with lightbox & fallback placeholders
- `src/components/DayCounter.jsx` — Automatic day counter with date previewer
- `src/components/Reasons.jsx` — 3D flipping keepsake cards
- `src/components/LoveLetter.jsx` — Interactive wax-sealed envelope with typewriter letter
- `src/components/Surprise.jsx` — Secret message & clickable butterflies/flowers
- `src/components/Footer.jsx` — Final keepsake page & return-to-top button
