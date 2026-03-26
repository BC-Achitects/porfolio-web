# Roadmap

## Objective

Consolidate the portfolio into a coherent, professional architecture presentation system with:

- consistent visual language
- image-first project pages
- Paraguayan Spanish across all content
- cleaner CSS structure
- reusable project detail conventions

This roadmap is designed to guide future iterations without losing the design direction already
established.

## Working Principles

- Prioritize images over text.
- Keep text concise and secondary.
- Preserve readable architectural drawings.
- Avoid generic website patterns.
- Prefer simplification over adding more UI.
- Maintain Spanish from Paraguay consistently.

## Phase 1: Cleanup

### Goal

Reduce accumulated inconsistency and remove leftover patterns that no longer belong to the current
direction.

### Tasks

1. Audit `styles.css`
   Identify legacy blocks that belong to older layout approaches such as:
   - early gallery/card systems
   - placeholder figure systems no longer used
   - duplicated project-page styles

2. Remove unused or superseded styles
   Keep only the active systems needed for:
   - global layout
   - navigation
   - home
   - generic content pages
   - project presentation board
   - lightbox

3. Normalize image wrappers
   Ensure the final project-page media system uses one consistent pattern instead of multiple older
   figure/card approaches.

4. Review residual UI clutter
   Confirm there are no:
   - leftover descriptive helper texts
   - visible decorative borders
   - outdated placeholder captions
   - mixed visual treatments across sections

### Expected Result

The stylesheet becomes easier to maintain and future changes stop fighting old rules.

## Phase 2: Standardization

### Goal

Turn the dynamic `project.html` + `data/projects.json` system into the canonical model for all
project detail pages.

### Tasks

1. Freeze the project page structure
   Standard sequence:
   - intro
   - hero
   - process
   - renders
   - drawings
   - details

2. Standardize section behavior
   - intro stays compact
   - hero is dominant
   - process uses few images with short captions
   - renders are large and clean
   - drawings are wide and readable
   - details are secondary but still clear

3. Standardize caption rules
   - short
   - one line when possible
   - below image only

4. Standardize metadata
   Recommended:
   - year
   - type
   - location

5. Standardize image sizing logic
   - major drawings use wide blocks
   - grouped renders use balanced rows
   - no forced thumbnail treatment for architectural content

6. Lock the project header system
   - fix the upper header as a recurring composition problem
   - balance title block and metadata block
   - remove redundant helper labels
   - treat the header as a stable structural element across all projects

### Expected Result

One reusable project-page model that can be applied to every project with minimal reinvention.

## Phase 3: Unification

### Goal

Bring all pages to the same visual and editorial level.

### Tasks

1. Maintain `project.html` as the canonical project template
   Any new project should be rendered from `data/projects.json` instead of a dedicated HTML file.

2. Keep `project.html` as the only project route template
   Use canonical URLs in the form `project.html?slug=<project-slug>` for project detail links.

3. Align `projects.html`
   Make project listing cards match the tone and hierarchy of the refined detail pages.

4. Refine `index.html`
   Bring the landing page closer to the visual quality of the project-detail experience.

5. Review `about.html` and `contact.html`
   Keep them minimal and consistent with the rest of the site.

### Expected Result

The site feels like one portfolio system instead of a set of pages developed at different moments.

## Phase 4: Language And Content Review

### Goal

Ensure the written layer matches the visual quality and follows the agreed language convention.

### Tasks

1. Review all visible text in every HTML page.
2. Normalize wording into Paraguayan Spanish.
3. Remove any accidental English or mixed regional phrasing.
4. Shorten captions and summaries where they feel too explanatory.
5. Keep architecture terminology precise and consistent.

### Expected Result

The whole site reads naturally and consistently in Spanish from Paraguay.

## Phase 5: Image Experience

### Goal

Improve how users inspect visual material across desktop and mobile.

### Tasks

1. Review all image proportions on real pages.
2. Confirm that important drawings remain legible without awkward scaling.
3. Improve the lightbox if needed:
   - better handling for very tall content
   - better mobile controls
   - smoother navigation
   - accessibility review

4. Check that large hero images and wide drawings still behave well on smaller screens.

5. Add a compact final gallery pattern
   - each project ends with a curated closing gallery
   - only selected images should appear there
   - do not repeat the entire project feed

6. Add optional side text-box compositions
   - only for images explicitly chosen by the user
   - compact editorial note beside the image
   - restrained text treatment so the image stays primary

### Expected Result

The portfolio becomes more pleasant to inspect and more reliable when presenting work.

## Reference-Informed Plan

Based on the visual logic observed in BIG's "Gastronomy Open Ecosystem" project page, the next
project-page refinement should follow this sequence:

1. Fix the top project header
   Make the first screen calmer, more aligned, and less cluttered.

2. Strengthen the visual narrative
   Keep long image-led sequences with short explanatory interruptions rather than long text blocks.

3. Build the compact final gallery
   Reserve the end of each project for a curated, denser closing gallery with only selected images.

4. Introduce side text boxes selectively
   Add text panels only next to images that need extra explanation and only when the user requests
   them.

5. Preserve hierarchy at all times
   The image remains primary, the note is secondary, and the header remains structurally stable.

## Recommended Execution Order

1. Phase 1: Cleanup
2. Phase 2: Standardization
3. Phase 3: Unification
4. Phase 4: Language And Content Review

## Current Status

Already implemented:

- clean dynamic renderer in `script.js`
- corrected Paraguayan Spanish text data in `data/projects.json`
- stabilized project header structure
- optional side note boxes for selected images
- optional compact final gallery per project

Pending user curation:

- define which images enter each `finalGallery`
- define which images need side notes and what those notes should say
5. Phase 5: Image Experience

## Definition Of Done

The project can be considered visually consolidated when:

- all project pages share the same presentation logic
- CSS no longer contains major legacy conflicts
- the site reads consistently in Paraguayan Spanish
- drawings are readable and visually prioritized
- the lightbox works well across page content
- the home page and internal pages feel like the same portfolio

## Files Most Likely To Change In Future Passes

- `styles.css`
- `project.html`
- `data/projects.json`
- `projects.html`
- `index.html`
- `about.html`
- `contact.html`
- `script.js`

## Final Note

Do not treat this roadmap as a feature wishlist.

It is a consolidation plan:

- simplify
- unify
- refine
- preserve the architecture-first direction
