# Samiksha Kenvadekar — Digital Archive

A responsive Next.js portfolio with a monochrome editorial archive and a cinematic, portrait-led hero.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. For a production build, run `npm run build` followed by `npm start`.

## What is included

- Responsive navigation and seven portfolio sections.
- Interactive skill categories, expandable project entries, a cursor-following ASCII portrait reveal and scroll-led section entrances.
- The supplied portrait and event photographs in `public/images/`.
- LinkedIn, GitHub and Instagram links from the supplied portfolio brief.

## Source accuracy notes

- The supplied semester-7 report is for an OCR neural-network project and names other students. It was not used as evidence for Samiksha's projects.
- Project-specific interface screenshots and a resume file were not present in the supplied assets. The portfolio uses typographic covers for projects without screenshots, and the hero's resume action is omitted rather than linking to an unrelated document.
- DataStoryAI is omitted because the materials describe it as a concept rather than a confirmed implemented project, and the latest brief says it is optional.
- The supplied event photos support competition participation, a project felicitation, a Startup Yatra presentation and a community event. Captions avoid unsupported award claims.
- The portrait uses an accessible canvas ASCII reveal with a static image fallback. The cursor locally darkens the portrait and reveals fine monochrome characters. The hero uses a soft vignette mask, monochrome contrast and a restrained halftone overlay. GSAP/ScrollTrigger control entrance reveals; Lenis is synchronized to the GSAP ticker.
