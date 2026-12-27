# Robin Mia Portfolio — Claude Build Instructions

Build in phases. Do not build everything in one answer. Stop after each phase and wait for Robin approval.

## Goal
Cinematic aura portfolio website for Robin Mia, freelance web developer in Budapest. It must win restaurant/local-business clients, look human-crafted, never generic AI/template.

## Reference rule
Learn from Dennis Snellenberg / Bruno Simon / Brittany Chiang level craft. Do not copy layout, code, text or assets.

## Brand
- Colours: near-black #100D0B, cream #FFF7EA, paprika #A3211B, forest #146B4F, amber #FFB27A
- Fonts: Fraunces display + Instrument Sans body
- Aura: slow moving paprika/forest/magenta glow, subtle, text always readable
- Real photo of Robin, serious office portrait
- No purple/blue gradient, no identical card grid, no emoji icons, no stock slogans

## Content
Hero: ROBIN MIA / Web developer in Budapest / I build cinematic websites that help local businesses look trusted, feel memorable and bring in customers.
Buttons: See selected work, Hire on Fiverr
Marquee: Restaurant websites, AI chatbots, Django apps, Python automation, GSAP animation
Selected work:
1. Lecso Hungarian Restaurant — https://robinx99git.github.io/lecso-hungarian-restaurant/
2. Dhaka Restaurant — website + AI chatbot — https://robinx99git.github.io/3d-restaurant-website-demo/v2/
3. 3D Burger Website — https://robinx99git.github.io/3d-burger-website/
4. TableBook — Django booking system — https://github.com/RobinX99git/django-restaurant-booking
Services/prices: Websites from $80, AI chatbots from $80, Django apps from $120, Python automation from $30
About: Budapest based, design first, code with care, stack HTML CSS JavaScript GSAP Python Django PostgreSQL
Process: Understand, Design, Build, Launch
Contact: Fiverr https://www.fiverr.com/robinmaipro , Upwork https://www.upwork.com/freelancers/~01685e7ec63cd69416 , GitHub https://github.com/RobinX99git

## Files required
Separate files only:
- index.html
- style.css
- script.js
- assets/ images
- README.md
Use GSAP + ScrollTrigger + Lenis. Mobile-first. prefers-reduced-motion support. No inline CSS/JS except tiny custom properties if unavoidable.

## Phase 1 — Plan only
Give concept, section order, hero composition, animation moments, mobile behaviour, file structure. No code. Wait approval.

## Phase 2 — Hero only
Build header, aura, giant ROBIN MIA type, portrait, lead text, buttons, marquee. Stop and show.

## Phase 3 — Remaining sections
Selected work asymmetric editorial layout, services bento, about, process, contact, footer.

## Phase 4 — Check and fix
Check phone layout, text overlap, image crop, links, animation performance, reduced motion, contrast. Fix all.

## Token saving rules
Use Sonnet for building, Opus only plan/hero if needed. Read only named files. Do not paste whole files back in chat. Short status after each phase. /clear between phases if context grows.

## UPDATE — 3D Cinematic Aura Direction (research based)
Robin wants real 3D, not only CSS glow.
Use Three.js WebGL + GSAP ScrollTrigger + Lenis. Separate files: index.html, style.css, script.js, scene.js, assets/.
Signature scene: one central glowing aura monolith/orb with RM energy core, paprika/forest/amber light, luminous dust particles, fog, film grain and vignette. It floats/breathes, reacts to mouse, camera moves through Z-depth on scroll. Each section is a film chapter: light colour, camera angle and object rotation change.
Hero: giant ROBIN MIA type in front/behind 3D object, portrait card tilted in 3D, magnetic buttons.
Work: project images as spotlit 3D planes/cards with tilt, parallax and hover glare, not flat grid.
Services: bento glass cards with aura borders.
Performance: mobile lite mode, lower pixel ratio, fewer particles, no heavy post-processing on phone, pause WebGL offscreen, reduced-motion fallback static aura. Target smooth 60fps desktop, no scroll jank.
Learn from Bruno Simon one hard idea, Oryzo one object with weight, Minh Pham restraint, Iventions spotlight projects. Do not copy.
Phase 1 must explain 3D scene, camera chapters, fallback and performance plan before code.
