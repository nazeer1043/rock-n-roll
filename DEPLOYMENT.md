# Rock N Roll — Studio Website Guide & Cloudflare Pages Deployment

## 1. Project Overview
- **Location:** `D:\rock_n_roll`
- **Stack:** React 19, TypeScript, Vite 6, Tailwind CSS, GSAP + ScrollTrigger, Lenis, SplitType
- **Raw Videos (Preserved Untouched):** `D:\rock_n_roll\assets_raw\`
  - `Woman_dancing_in_dark_studio_9c2b279a_1080p.mp4` -> `public/frames/dance/` (96 WebP frames desktop, 64 frames mobile)
  - `Man_playing_acoustic_guitar_7dfa8fd9_1080p.mp4` -> `public/frames/music/` (96 WebP frames desktop, 64 frames mobile)
  - `Man_playing_guitar_and_woman_76e4cbba_1080p.mp4` -> `public/frames/duo/` (96 WebP frames desktop, 64 frames mobile)

## 2. Updating Editable Client Content
Before going live, verify and edit these three files:
1. `src/data/contactDetails.ts`
   - `phoneDisplay` and `phoneHref`
   - `whatsappNumberE164` (digits only with country code, e.g. `919876543210`)
   - `addressLine1`, `addressLine2`, and `googleMapsUrl`
   - `instagramHandle`, `instagramUrl`, `youtubeUrl`, `timings`
2. `src/data/studioContent.ts`
   - Dance styles & instrument details under `programmes.disciplines`
   - Exact Cambridge affiliation name & university certificate wording under `recognition.highlights`
3. `src/data/navigation.ts`
   - Top & footer navigation labels/anchors (`Home`, `Dance`, `Music`, `About`, `Contact`)

## 3. Local Development & Build
```bash
npm install
npm run dev       # Start local dev server
npm run build     # Type-check and build production bundle into dist/
npm run preview   # Preview production build locally
```

## 4. Deploying Free on Cloudflare Pages (via GitHub)
1. Push `D:\rock_n_roll` to a GitHub repository (`assets_raw/` is ignored via `.gitignore` so raw MP4s stay local while optimized `public/frames/` WebPs ship cleanly — total ~5.7 MB across all desktop + mobile sequences).
2. Log into the **Cloudflare Dashboard** -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. `public/_headers` automatically configures immutable 1-year caching for `/frames/*`, `/frames-mobile/*`, and `/assets/*` on Cloudflare's free CDN.
