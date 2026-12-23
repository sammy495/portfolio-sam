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

- Responsive navigation and a complete editorial story from hero to footer: About, interactive disciplines, selected projects, development process, skills, education and milestones.
- Interactive discipline and skill selectors, expandable project presentations, a transparent portrait cutout with subtle pointer parallax, and fine image shards that disperse and reassemble with scroll progress.
- A fixed Motion On/Off control that enables or disables Lenis, GSAP reveals, portrait parallax and scroll effects. Reduced-motion preference starts motion disabled.
- The supplied portrait and event photographs in `public/images/`. `portrait-cutout.png` is the locally processed transparent hero asset; `portrait.jpg` is retained as its source image.
- LinkedIn, GitHub and Instagram links from the supplied portfolio brief.

## Source accuracy notes

- The supplied semester-7 report is for an OCR neural-network project and names other students. It was not used as evidence for Samiksha's projects.
- Project-specific interface screenshots and a resume file were not present in the supplied assets. The portfolio uses typographic covers for projects without screenshots, and the hero's resume action is omitted rather than linking to an unrelated document.
- DataStoryAI is omitted because the materials describe it as a concept rather than a confirmed implemented project, and the latest brief says it is optional.
- The supplied event photos support competition participation, a project felicitation, a Startup Yatra presentation and a community event. Captions avoid unsupported award claims.
- The portrait remains a natural photograph with a transparent cutout, soft vignette, monochrome contrast, subtle rim light and restrained pointer parallax. Its canvas shards are sampled from the cutout and scrubbed with GSAP ScrollTrigger; returning to the top reassembles the image. Reduced-motion preference turns off the shard effect and Lenis scrolling. The Shree Devi Mauli Mandir website is the featured project; no unverified live or repository link is shown. Lenis is synchronized to the GSAP ticker.
