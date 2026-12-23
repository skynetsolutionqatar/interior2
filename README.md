# SkyInterior v1 (board: "Home — Desktop")

Static site: semantic HTML, Tailwind CSS v4, vanilla JS, GSAP (+ ScrollTrigger), Phosphor Light icons, Inter.
Tokens come from the InterioNest design system (`src/input.css` `@theme`).

```
npm install
npm run build    # copies vendor files, builds assets/css/styles.css
npm run dev      # Tailwind watch
npm run serve    # http://localhost:4101
```

- Markup: one plain HTML file per page (see Pages). The header and footer are repeated in each file, so change them everywhere. Motion: `assets/js/motion.js` (driven by `data-reveal`, `data-reveal-group`, `data-count`, `data-parallax`, `data-ring`). Interaction: `assets/js/main.js`.
- Hidden start states exist only with JS and no `prefers-reduced-motion`.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Residential, commercial, turnkey, FAQ |
| `projects.html` | Nine projects with a type filter (`?type=residential` preselects) |
| `project.html` | Example project; copy it once per real project |
| `about.html`, `process.html`, `contact.html` | Studio, four steps, enquiry form |
| `privacy.html`, `terms.html` | Outlines to replace with reviewed text |
| `404.html` | Not found; the host must be set to serve it |

Only Home has a design board. The other pages extend its tokens and components.

## Deviations from the board
- Board is desktop only; 390 and 768 layouts are adapted (stacked / two-column).
- Header gains a menu button below 1024px; nav adds "Process" in place of "Journal" (no journal page in v1).
- Photos: from Unsplash, stored in `assets/img/` (credits below). They are stock: replace them with the client's own work before showing them as real projects.
- Placeholders kept as in the board: `[YRS]`, `[PHONE]`, `[EMAIL]`, `[ADDRESS]`, client quote and project names. Inner pages add `[HOURS]`, `[AREA]`, `[YEAR]`, `[DATE]`, `[Location]` and `[Team member]`.
- The form has no backend; it validates and shows a confirmation.

## Next
v2 ("Home — v2", full-bleed hero) goes in `../02/`.

## Photo credits (Unsplash License)
| File | Photographer | Source |
|---|---|---|
| `living.jpg` | D5 Render | https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window--_eNaluvWv0 |
| `dining.jpg` | Julia | https://unsplash.com/photos/brown-wooden-table-with-chairs-JggpIf_rt4E |
| `commercial.jpg` | Jose Losada | https://unsplash.com/photos/black-and-brown-chairs-and-tables-DyFjxmHt3Es |
| `studio.jpg` | Eric Human | https://unsplash.com/photos/fabric-swatches-sketches-and-vase-on-a-table-kpipTG3gIk8 |
| `project-1.jpg` | Aalo Lens | https://unsplash.com/photos/modern-living-room-with-large-windows-and-comfortable-seating-LqGf5UvHCZ8 |
| `project-2.jpg` | Musemind | https://unsplash.com/photos/a-room-with-a-desk-and-a-chair-srTPWPbK0Dg |
| `project-3.jpg` | Prydumano Design | https://unsplash.com/photos/a-living-room-with-a-large-green-couch-VZ2z8ozzy10 |
| `project-4.jpg` | Kam Idris | https://unsplash.com/photos/a-room-with-a-table-chairs-and-a-plant-with-lights-wMzpa3WsDkI |
| `project-5.jpg` | Aalo Lens | https://unsplash.com/photos/modern-lobby-with-marble-reception-desk-and-plants-pt0nGH-NvoA |
| `project-6.jpg` | Le Quan | https://unsplash.com/photos/a-bedroom-with-a-bed-and-a-chair-ErDrzSvSNv4 |
| `project-7.jpg` | Polina Kuzovkova | https://unsplash.com/photos/an-empty-restaurant-with-green-tables-and-chairs--UL713I8tQk |
| `project-8.jpg` | Prydumano Design | https://unsplash.com/photos/a-modern-living-room-with-a-large-window-vIbxvHj9m9g |
| `project-9.jpg` | SPurno Animation Studio | https://unsplash.com/photos/a-modern-kitchen-with-a-bar-and-stools-80DAbtNfh4k |
| `detail-dining.jpg` | Gaëlle Lewyllie | https://unsplash.com/photos/a-wooden-table-with-green-chairs-in-a-room-L45EHVR2xDY |
| `detail-bedroom.jpg` | mk. s | https://unsplash.com/photos/a-bed-with-a-lamp-and-pillows-hI7l4BRVgeQ |
| `detail-bathroom.jpg` | Peter Muniz | https://unsplash.com/photos/modern-bathroom-with-stone-tiles-and-wooden-vanity-9OKuf13OidA |
| `detail-kitchen.jpg` | Bilal Mansuri | https://unsplash.com/photos/a-kitchen-with-white-cabinets-and-a-wooden-ceiling-PkepZpGteGQ |
| `service-residential.jpg` | Spacejoy | https://unsplash.com/photos/white-and-gray-sofa-chair-near-window-Kh4tedFdHz4 |
| `service-commercial.jpg` | Aalo Lens | https://unsplash.com/photos/modern-lounge-area-with-contemporary-furniture-and-large-windows-yGEohCLnrl0 |
| `service-turnkey.jpg` | Caroline Badran | https://unsplash.com/photos/modern-kitchen-island-with-dining-area-and-concrete-ceiling-FU13vB_pm_4 |
| `about-wide.jpg` | andy chiu | https://unsplash.com/photos/modern-living-room-with-stylish-furniture-and-ambient-lighting-MfbQOer86JI |
| `process-1.jpg` | Mohammad Lotfian | https://unsplash.com/photos/person-holding-orange-material-sample-D6mlvnGbAVg |
| `process-2.jpg` | Ryan Ancill | https://unsplash.com/photos/white-printer-paper-beside-pen-and-pen-0w1MiTY78h0 |
| `process-3.jpg` | Olek Buzunov | https://unsplash.com/photos/interior-room-undergoing-renovation-with-exposed-walls-and-doorway-R2olgus7AO4 |
| `process-4.jpg` | Spacejoy | https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-fire-place-EVjqpcn79AM |
| `contact.jpg` | Puscas Adryan | https://unsplash.com/photos/modern-living-room-with-natural-light-and-wooden-accents-2cfj0Y5ch00 |
| `not-found.jpg` | Thanos Pal | https://unsplash.com/photos/brown-and-green-plant-on-brown-wooden-table-lPZZXH9sjZU |
