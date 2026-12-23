# SkyInterior

A multi-page website template for interior design studios. Plain HTML, Tailwind CSS v4 and GSAP, with no framework and no backend.

![SkyInterior home page](docs/preview.jpg)

## Features

- Ten responsive pages, designed for phone, tablet and desktop
- Project gallery with a filter by type
- Scroll reveals, counters and parallax that respect the visitor's reduced-motion setting
- Button hover and press effects in CSS only
- Fonts, icons, scripts and photos all stored in the repo, so pages load nothing from other sites

## Getting started

You need [Node.js](https://nodejs.org) with npm.

```bash
git clone https://github.com/skynetsolutionqatar/interior2.git
cd interior2
npm install
npm run serve
```

Open <http://localhost:4101>.

| Command | What it does |
|---|---|
| `npm run serve` | Serves the site locally on port 4101 |
| `npm run dev` | Rebuilds the CSS whenever you save a change |
| `npm run build` | Copies fonts, icons and GSAP into `assets/vendor/`, then builds the minified CSS |

While editing, run `npm run dev` and `npm run serve` in separate terminals. Run `npm run build` before you commit.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Residential, commercial and turnkey services, plus an FAQ |
| `projects.html` | Nine projects with a type filter |
| `project.html` | Example project page |
| `about.html` | Studio story, values and team |
| `process.html` | The four project steps |
| `contact.html` | Enquiry form and contact details |
| `privacy.html`, `terms.html` | Outlines for your own legal text |
| `404.html` | Page not found |

## Project structure

```text
├── *.html              One file per page
├── src/input.css       Design tokens and component styles (edit this)
├── assets/
│   ├── css/styles.css  Built CSS (don't edit)
│   ├── img/            Photos and favicon
│   ├── js/main.js      Menu, project filter, enquiry form
│   ├── js/motion.js    All GSAP animation
│   └── vendor/         GSAP, Inter and Phosphor icons (copied by the build)
├── scripts/vendor.mjs  Copies the vendor files
└── serve.json          Local server settings
```

## Customising

**Colours, fonts and sizes.** Change the tokens in the `@theme` block of `src/input.css`, then rebuild.

**Header and footer.** They are repeated in every HTML file, so make each change in all ten.

**Projects.** Copy `project.html` for each real project, then link to it from its card in `projects.html`. The card's `data-type` (`residential`, `commercial` or `turnkey`) controls the filter. Link to a filtered list with `projects.html?type=residential`.

**Buttons.** Add the `btn` class for the hover and press effects. Use it with `btn-pill` or `btn-outline` for the two main styles.

**Animation.** Add these attributes in the HTML; no JavaScript needed:

| Attribute | Effect |
|---|---|
| `data-reveal` | Fades the element up as it scrolls into view |
| `data-reveal-group` | Does the same for each child, one after another |
| `data-count="120"` | Counts up to the number; add `data-suffix="+"` for a suffix |
| `data-parallax` | Moves a photo slightly on scroll |
| `data-ring` | Draws the ring around a word |

## Before you launch

- [ ] Replace everything in `[brackets]`: contact details, names, quotes, locations and dates
- [ ] Replace the sample figures (120+ projects, 15 awards) with real ones
- [ ] Check that the sample copy matches what you offer, including the FAQ and the free consultation
- [ ] Swap the stock project photos for your own work
- [ ] Connect the enquiry form; it shows a thank-you message but **doesn't send anything yet** (`assets/js/main.js`)
- [ ] Add reviewed privacy and terms text

## Deployment

The built files are in the repo, so any static host works. Publish the project root with no build command, and set `404.html` as the not-found page if your host doesn't do so automatically.

## Credits

- [Tailwind CSS](https://tailwindcss.com), [GSAP](https://gsap.com), [Phosphor Icons](https://phosphoricons.com) and [Inter](https://rsms.me/inter/)
- Photos from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license)

<details>
<summary>Photo credits</summary>

| File | Photographer | Source |
|---|---|---|
| `living.jpg` | D5 Render | [View](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window--_eNaluvWv0) |
| `dining.jpg` | Julia | [View](https://unsplash.com/photos/brown-wooden-table-with-chairs-JggpIf_rt4E) |
| `commercial.jpg` | Jose Losada | [View](https://unsplash.com/photos/black-and-brown-chairs-and-tables-DyFjxmHt3Es) |
| `studio.jpg` | Eric Human | [View](https://unsplash.com/photos/fabric-swatches-sketches-and-vase-on-a-table-kpipTG3gIk8) |
| `project-1.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-living-room-with-large-windows-and-comfortable-seating-LqGf5UvHCZ8) |
| `project-2.jpg` | Musemind | [View](https://unsplash.com/photos/a-room-with-a-desk-and-a-chair-srTPWPbK0Dg) |
| `project-3.jpg` | Prydumano Design | [View](https://unsplash.com/photos/a-living-room-with-a-large-green-couch-VZ2z8ozzy10) |
| `project-4.jpg` | Kam Idris | [View](https://unsplash.com/photos/a-room-with-a-table-chairs-and-a-plant-with-lights-wMzpa3WsDkI) |
| `project-5.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-lobby-with-marble-reception-desk-and-plants-pt0nGH-NvoA) |
| `project-6.jpg` | Le Quan | [View](https://unsplash.com/photos/a-bedroom-with-a-bed-and-a-chair-ErDrzSvSNv4) |
| `project-7.jpg` | Polina Kuzovkova | [View](https://unsplash.com/photos/an-empty-restaurant-with-green-tables-and-chairs--UL713I8tQk) |
| `project-8.jpg` | Prydumano Design | [View](https://unsplash.com/photos/a-modern-living-room-with-a-large-window-vIbxvHj9m9g) |
| `project-9.jpg` | SPurno Animation Studio | [View](https://unsplash.com/photos/a-modern-kitchen-with-a-bar-and-stools-80DAbtNfh4k) |
| `detail-dining.jpg` | Gaëlle Lewyllie | [View](https://unsplash.com/photos/a-wooden-table-with-green-chairs-in-a-room-L45EHVR2xDY) |
| `detail-bedroom.jpg` | mk. s | [View](https://unsplash.com/photos/a-bed-with-a-lamp-and-pillows-hI7l4BRVgeQ) |
| `detail-bathroom.jpg` | Peter Muniz | [View](https://unsplash.com/photos/modern-bathroom-with-stone-tiles-and-wooden-vanity-9OKuf13OidA) |
| `detail-kitchen.jpg` | Bilal Mansuri | [View](https://unsplash.com/photos/a-kitchen-with-white-cabinets-and-a-wooden-ceiling-PkepZpGteGQ) |
| `service-residential.jpg` | Spacejoy | [View](https://unsplash.com/photos/white-and-gray-sofa-chair-near-window-Kh4tedFdHz4) |
| `service-commercial.jpg` | Aalo Lens | [View](https://unsplash.com/photos/modern-lounge-area-with-contemporary-furniture-and-large-windows-yGEohCLnrl0) |
| `service-turnkey.jpg` | Caroline Badran | [View](https://unsplash.com/photos/modern-kitchen-island-with-dining-area-and-concrete-ceiling-FU13vB_pm_4) |
| `about-wide.jpg` | andy chiu | [View](https://unsplash.com/photos/modern-living-room-with-stylish-furniture-and-ambient-lighting-MfbQOer86JI) |
| `process-1.jpg` | Mohammad Lotfian | [View](https://unsplash.com/photos/person-holding-orange-material-sample-D6mlvnGbAVg) |
| `process-2.jpg` | Ryan Ancill | [View](https://unsplash.com/photos/white-printer-paper-beside-pen-and-pen-0w1MiTY78h0) |
| `process-3.jpg` | Olek Buzunov | [View](https://unsplash.com/photos/interior-room-undergoing-renovation-with-exposed-walls-and-doorway-R2olgus7AO4) |
| `process-4.jpg` | Spacejoy | [View](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-fire-place-EVjqpcn79AM) |
| `contact.jpg` | Puscas Adryan | [View](https://unsplash.com/photos/modern-living-room-with-natural-light-and-wooden-accents-2cfj0Y5ch00) |
| `not-found.jpg` | Thanos Pal | [View](https://unsplash.com/photos/brown-and-green-plant-on-brown-wooden-table-lPZZXH9sjZU) |

</details>
