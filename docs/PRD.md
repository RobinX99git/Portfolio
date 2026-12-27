# Product Requirements Document (PRD)
## Robin Mia — 3D Cinematic Aura Portfolio Website

**Version:** 1.0  
**Date:** 27 December 2026  
**Owner:** Robin Mia  
**Builder:** Claude Code, reviewed phase by phase by Robin and Einstein  
**Status:** Approved direction, Phase 1 planning next

---

## 1. Product Summary
A personal portfolio website for Robin Mia, freelance web developer based in Budapest, Hungary. The site is a cinematic, animated, aura-style 3D experience that proves Robin's skill in the first five seconds and converts restaurant and local-business visitors into Fiverr, Upwork or direct enquiries.

The portfolio itself is the strongest sales demo. It must feel human-crafted and art-directed, never like a generic AI template.

## 2. Problem
Robin has live work (Lecso, Dhaka Restaurant, 3D Burger, TableBook) and active Fiverr/Upwork profiles, but no single personal website that:
- shows all work in one memorable place,
- proves 3D/animation skill immediately,
- can be sent to Budapest local businesses during outreach,
- builds trust with clear services, prices and contact routes.

## 3. Goals
1. Make a visitor say "wow" within 5 seconds.
2. Show 4 selected projects with live links.
3. Explain 4 services with starting prices.
4. Drive clicks to Fiverr and Upwork.
5. Load fast and scroll smoothly on phone and desktop.
6. Be easy to update later with new projects.

## 4. Non-Goals
- No blog, CMS, login, database or checkout in v1.
- No copying any reference site layout, code, text or assets.
- No heavy 3D game world that hides contact information.
- No fake testimonials, fake clients or fake numbers.

## 5. Target Users
| User | Need | Success action |
|---|---|---|
| Budapest restaurant/café owner | Trust, price clarity, see example | Click Fiverr or contact |
| Fiverr/Upwork buyer | Proof of skill | Open project, then hire |
| Other developers/clients | Technical credibility | Open GitHub |

## 6. Brand and Art Direction
- **Style:** 3D, cinematic, animated, aura.
- **Colours:** Near-black `#100D0B`, cream `#FFF7EA`, paprika `#A3211B`, forest `#146B4F`, amber `#FFB27A`.
- **Typography:** Fraunces for display, Instrument Sans for body.
- **Photo:** Robin's approved serious office portrait.
- **Avoid:** purple/blue gradients, identical card grids, emoji icons, stock slogans, toy-like 3D, unreadable text over glow.
- **References for learning only:** Bruno Simon (one hard idea), Oryzo (one object with weight), Minh Pham (restraint), Iventions (spotlit projects), Dennis Snellenberg (freelance conversion).

## 7. Signature 3D Experience
### 7.1 Central object
One glowing aura monolith/orb with an RM energy core. Paprika, forest and amber light. Luminous dust particles, soft fog, film grain and vignette.

### 7.2 Motion
- Idle float and breathing scale.
- Mouse/touch parallax with inertia, never jumpy.
- Scroll moves camera through Z-depth; each section is a film chapter with changed camera angle, object rotation and light colour.
- Giant ROBIN MIA typography sits in front of and behind the 3D object for depth.
- Portrait card uses 3D tilt.
- Magnetic primary buttons on desktop.

### 7.3 Performance rules
- Three.js WebGL, GSAP ScrollTrigger, Lenis smooth scroll, one synced animation loop.
- Mobile lite mode: lower pixel ratio, fewer particles, no heavy post-processing.
- Pause WebGL rendering when canvas is offscreen.
- `prefers-reduced-motion`: static aura, no camera flight, content fully readable.
- Target: smooth 60fps desktop, no scroll jank on mid-range phone.

## 8. Information Architecture
1. Header: RM. logo, Work, Services, About, Start a project.
2. Hero: availability line, ROBIN MIA, value sentence, portrait, See selected work, Hire on Fiverr.
3. Marquee: Restaurant websites, AI chatbots, Django apps, Python automation, GSAP animation.
4. Selected Work: 4 projects, asymmetric editorial layout, spotlit 3D-tilt image cards, live links.
5. Services: bento layout, 4 services, starting prices.
6. About: short story, stack tags.
7. Process: Understand, Design, Build, Launch.
8. Contact: large closing headline, Fiverr, Upwork, GitHub.
9. Footer: copyright, Budapest, back to top.

## 9. Content Requirements
### Hero copy
- Eyebrow: `Budapest, Hungary · Available for freelance`
- H1: `Robin Mia`
- Lead: `I build cinematic websites that help local businesses look trusted, feel memorable and bring in customers.`

### Projects
| Project | Type | Link |
|---|---|---|
| Lecso Hungarian Restaurant | Restaurant website | https://robinx99git.github.io/lecso-hungarian-restaurant/ |
| Dhaka Restaurant | Website + AI chatbot | https://robinx99git.github.io/3d-restaurant-website-demo/v2/ |
| 3D Burger Website | Animated landing page | https://robinx99git.github.io/3d-burger-website/ |
| TableBook | Django booking app | https://github.com/RobinX99git/django-restaurant-booking |

### Services and starting prices
- Websites: from $80
- AI chatbots: from $80
- Django apps: from $120
- Python automation: from $30

### Contact links
- Fiverr: https://www.fiverr.com/robinmaipro
- Upwork: https://www.upwork.com/freelancers/~01685e7ec63cd69416
- GitHub: https://github.com/RobinX99git

## 10. Technical Requirements
Separate files, no single-file build:
```text
index.html
style.css
script.js
scene.js
README.md
assets/
  robin.jpg
  lecso.jpg
  dhaka.jpg
  burger.jpg
  tablebook.jpg
```
- `scene.js` owns Three.js scene only.
- `script.js` owns GSAP, Lenis and UI interaction.
- Semantic HTML, alt text, keyboard focus states, meta description and Open Graph tags.
- No inline CSS/JS except unavoidable tiny custom properties.
- All external links open safely with `rel="noopener"`.

## 11. Responsive Requirements
- Phone first check at 390px width: no horizontal scroll, no text overlap, tap targets at least 44px.
- Hero type scales without covering portrait or buttons.
- Project cards stack cleanly; images keep correct crop.
- Header simplifies on mobile; contact remains reachable.

## 12. Build Phases and Approval Gates
| Phase | Deliverable | Gate |
|---|---|---|
| 1 | Concept, 3D scene plan, camera chapters, mobile fallback, file structure. No code. | Robin approves plan |
| 2 | Header, aura/3D hero, portrait, buttons, marquee | Robin approves hero screenshot |
| 3 | Work, services, about, process, contact, footer | Robin approves full page |
| 4 | Phone/desktop checks, links, performance, reduced motion, fixes | Einstein verifies live |
| 5 | README, GitHub repo, Pages publish | Robin approves publish |

Claude must stop after each phase and wait. Short status only, do not paste whole files in chat. Use Sonnet for building; Opus only for plan/hero if needed.

## 13. Acceptance Criteria
- [ ] Real Three.js 3D object visible and animated in hero.
- [ ] Aura colours match brand; text readable everywhere.
- [ ] Scroll camera/chapter change works without jank.
- [ ] 4 projects shown with correct images and live links.
- [ ] Services and starting prices correct.
- [ ] Fiverr, Upwork and GitHub links correct.
- [ ] Phone layout verified at 390px.
- [ ] Reduced-motion fallback works.
- [ ] Separate `index.html`, `style.css`, `script.js`, `scene.js`.
- [ ] README explains project, stack, structure and live link.
- [ ] No copied reference design, no fake claims, no demo wording.

## 14. Risks and Mitigations
| Risk | Mitigation |
|---|---|
| 3D slows phone | Mobile lite mode, particle budget, pause offscreen |
| Looks AI/template | Real photo, specific copy, asymmetric layout, brand colours |
| Claude burns tokens | Phase gates, named files only, short status, /clear between phases |
| Animation hides content | Content readable with JS/WebGL disabled |

## 15. Future v2 Ideas
- Custom domain.
- Hungarian language version for local outreach.
- Case-study pages per project.
- Contact form with spam protection.
- Analytics after Robin approves a privacy-friendly tool.
