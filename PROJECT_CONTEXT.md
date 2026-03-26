# Project Context

## Purpose

This project is a personal architecture portfolio for Cristhian Benitez.

The site should present academic and design work with the visual quality of a professional
architecture portfolio, prioritizing drawings, renders, and project boards over heavy text.

## Core Principles

- Images are the main content.
- Text is secondary and should stay minimal.
- The site should feel like an architecture review board, not a blog or generic template.
- Drawings must remain readable.
- Layouts should respect the natural proportions of images whenever possible.
- Captions should be short and placed below images.
- Avoid visual clutter, decorative cards, and unnecessary overlays.

## Portfolio Tone

- Minimal
- Clean
- Architectural
- Professional
- Editorial
- White or off-white background
- Elegant typography with restrained use

## Global Site Structure

The site currently uses a mixed structure:

- static pages for `index.html`, `about.html`, `projects.html`, and `contact.html`
- one dynamic project detail template: `project.html`
- one data source for project content: `data/projects.json`
- project detail routes should use the canonical format: `project.html?slug=<project-slug>`

## Current Visual Direction

### Home

- Minimal landing page
- Clear typography
- Simple navigation
- Project previews leading into detail pages

### Project Detail Pages

The target direction for project detail pages is now represented by the dynamic combination of
`project.html` + `data/projects.json`.

The visual reference direction is closer to editorial project pages such as the BIG project page
for "Gastronomy Open Ecosystem", translated to this portfolio's own minimalist language.

This does not mean copying the reference literally. It means preserving these qualities:

- strong top hierarchy
- clean fixed project header
- long visual flow led by images
- sparse but precise explanatory text
- alternating rhythm between full-width media and compact explanatory moments
- compact gallery curation at the end instead of endless repeated grids

Project pages should follow this sequence:

1. Intro
2. Hero image
3. Process
4. Renders
5. Drawings
6. Details
7. Compact final gallery

## Project Page Conventions

### Intro

- Small title
- Short summary only
- Minimal metadata
- No large editorial text blocks
- The header should feel fixed, calm, and structurally aligned
- The upper project header must be reviewed whenever spacing changes elsewhere in the page

Recommended metadata:

- Year
- Type
- Location

### Fixed Header Guidance

- The upper project header is a key anchor and must be visually stable.
- It should remain close to the top edge of the page and not drift too low.
- The title column and metadata column must feel balanced in height and weight.
- Avoid helper titles such as "Detalle del proyecto" unless they add real navigational value.
- The metadata should read like a compact technical sheet, not a competing title block.
- When adjusting this area, always review:
  - vertical alignment between title and metadata
  - width ratio between both columns
  - summary length
  - spacing above the hero image

### Hero

- One dominant project image
- Very large
- No overlay text
- No visible decorative frame

### Process

- Use diagrams, concept graphics, urban relation images, site logic, orientation logic
- Maximum of a few key images
- Short one-line captions only
- Same graphic language across all diagrams

### Renders

- Large images
- Clean grid
- No cropping of important content
- Important views should feel spacious
- If there are three related perspectives, they can sit together in one row

### Drawings

- Plans, sections, site plan, and other architectural drawings must be large and readable
- Horizontal drawings should span wide blocks
- Preserve original proportions
- Use `object-fit: contain` where needed
- Avoid thumbnail-like presentation
- Similar importance should be given to major drawings like plan, section, and site layout

### Details

- Smaller than main drawings
- Still clear and readable
- Organized in a calm secondary grid

### Compact Final Gallery

- Each project should end with a compact final gallery.
- This final gallery is not meant to repeat every image already shown above.
- It should contain only a curated subset of images chosen intentionally.
- The user will indicate later which images belong there.
- The gallery should feel dense, clean, and calm.
- It should work as a closing visual summary of the project.

Rules:

- compact grid
- no oversized captions
- no repeated explanatory paragraphs
- no decorative frames
- prioritize rhythm and image relationships over strict card uniformity

### Text Boxes Next To Selected Images

- Some images will later require a text box beside them.
- These text boxes should only appear on images explicitly indicated by the user.
- They are not global captions and should not be added automatically.
- They should work as brief conceptual notes, process explanations, or contextual clarifications.

Rules:

- short text only
- side-by-side composition with the selected image
- text box should be visually restrained
- never let the text box dominate the image
- use them sparingly as editorial support, not as a default layout pattern

Current implementation support in `data/projects.json`:

- `noteTitle`
- `noteText`
- `noteClasses`

These can be added directly to any media item inside a section.

### Current Dynamic Support

The dynamic project system now supports:

- fixed top intro with title, summary, and metadata
- hero image section
- regular project sections rendered from `sections`
- optional side text boxes on selected media items
- optional compact final gallery rendered from `finalGallery`

Current rule:

- keep `finalGallery` empty until the user explicitly indicates which images should close the project

### Infinite Carousel Component

The final gallery now uses a reusable infinite horizontal carousel component.

Current behavior:

- infinite manual loop in both directions
- mouse drag
- touch swipe
- wheel scroll
- arrow buttons
- keyboard left/right when the viewport is focused
- no autoplay

Files involved:

- `script.js`
- `styles.css`
- `data/carousel-mock.json`

Quick adjustment notes:

- card width: `--carousel-card-width` in `.compact-gallery-shell`
- card height: `--carousel-card-height` in `.compact-gallery-shell`
- gap between panels: `--carousel-gap` in `.compact-gallery-shell`
- snap alignment: `--carousel-snap` in `.compact-gallery-shell`
- drag sensitivity: `data-drag-factor` on `[data-carousel]`
- wheel sensitivity: `data-wheel-factor` on `[data-carousel]`

Mock data:

- reusable sample items are stored in `data/carousel-mock.json`
- a JS fallback mock is also exposed as `window.PORTFOLIO_CAROUSEL_MOCK`

## Caption Rules

- Keep captions short
- One line when possible
- Place captions below images
- Remove captions if they do not add value

Do not use:

- Long descriptive paragraphs under images
- Overlay text on top of images
- Instructional filler text

## Styling Rules

- No boxed card look for key architectural images
- No visible borders around hero images unless intentionally used
- No unnecessary shadows
- Minimal use of rounded corners
- Spacing should feel generous but efficient

## Image Behavior Rules

- Do not force all images into the same size
- Respect original aspect ratios
- Landscape drawings should appear wider
- Portrait renders can remain vertical
- Important drawings should be readable without needing zoom first

## Lightbox Rules

- Any important project image or drawing can open in a modal
- Dark background
- Centered media
- Previous/next navigation
- Close button
- Media should fit screen without distortion

## Current Housing Project Asset Logic

The `polideportivo` entry in `data/projects.json` uses assets from `images/project1`.

Current grouping:

### Hero

- `portada.png`

### Process

- `ubicación.jpg`
- `grafico-1.jpg`

### Renders

- `persp-1.png`
- `persp-2.png`
- `persp-3.png`
- `vista.jpg`

### Drawings

- `planta-baja.jpg`
- `planta-alta.jpg`
- `implantación.jpg`
- `corte.jpg`

### Details

- `detalle-1.jpg`
- `detalle-2.jpg`

## Content Conventions

- Use Paraguayan Spanish across the site
- Keep wording concise
- Prefer architectural terminology over generic portfolio language
- Avoid placeholder instructional text in the final UI

### Language Convention

- The official project language is Spanish as used in Paraguay.
- Avoid mixing with English except where technically necessary.
- Avoid mixing with other Spanish regional variants when wording UI, captions, metadata, or
  project descriptions.
- Prefer consistent Paraguayan Spanish in tone and vocabulary across the whole portfolio.

## Improvement Priorities

1. Keep `project.html` + `data/projects.json` as the only source of truth for project detail pages.
2. Preserve redirect compatibility from legacy pages without rebuilding separate project templates.
3. Continue refactoring `styles.css` to remove outdated layers and duplicated systems.
4. Improve consistency in metadata, captions, spacing, and image hierarchy across the site.
5. Refine the fixed project header and define the compact final gallery system.

## Notes For Future Agents Or Collaborators

- Before editing, check whether the current goal is content cleanup, layout refinement, or system refactor.
- Preserve the image-first direction.
- Do not reintroduce generic card-style UI for project boards.
- Prefer improving hierarchy and readability over adding more elements.
- When in doubt, simplify.
- When adding a new project, prefer editing `data/projects.json` instead of creating a new HTML page.
