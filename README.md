# Architecture Atlas

Architects on a timeline: each name at the year they were born, with a line to every building at the year it was finished.

- **Timeline**: grouped by region; scroll or drag, zoom with − and +.
- **Search** a name or a building.
- **Covers**: the same architects as a shelf of covers, filtered by region.
- **Poster**: the whole timeline as a PNG, in four colour styles.
- Light and dark, and links you can share (`#corbusier`).

## Data

`site/data/architecture.json` currently holds a **hand-entered starter set of architects and works that has not been checked against sources**.
Replace it with sourced Wikidata records:

    python3 scripts/fetch_wikidata.py architecture

The importer has not yet been run against the live service. On GitHub, run the "Refresh data" workflow;
it opens a pull request (enable Settings > Actions > "Allow GitHub Actions to create pull requests").

## Run locally

    python3 -m http.server -d site

## Publish

Settings > Pages > Source: GitHub Actions.

## Adding a field

Add `fields/<name>/field.json` with its Wikidata occupation IDs, run the importer, and point the site at the new data file.
The title and data path in `site/` are still architecture-specific.

## Built with

The page has no build step; compiled and copied parts live in `site/vendor/` and `site/assets/` with their licences.

| Repository | What it does here |
|---|---|
| [three.js](https://github.com/mrdoob/three.js) | Draws the background |
| [ShaderGradient](https://github.com/ruucm/shadergradient) | Background: its noise and colour mix, ported to plain three.js |
| [GSAP](https://github.com/greensock/GSAP) | Draws an architect's lines when chosen |
| [Spectral.js](https://github.com/rvanwijnen/spectral.js) | Line colours mixed like pigment |
| [Liquid Glass](https://github.com/bilalgursen/liquid-glass) | Theme button |
| [Looseleaf](https://github.com/kevintngo/looseleaf) | Sun and moon icons, drawn after theirs |
| [liquid-logo](https://github.com/collidingScopes/liquid-logo) | Liquid-metal header mark |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Motion: press, hover and panel timing |
| [css-doodle](https://github.com/css-doodle/css-doodle) | A tile mark for each architect |
| [ascii](https://github.com/bas3line/ascii) | Contour map when nothing is found |
| [Tegaki](https://github.com/gkurt/tegaki) | Handwritten note in About |
| [Hairline](https://github.com/lucasmarkes/hairline) | Line figure in About |
| [glsl-studies](https://github.com/gokayfem/glsl-studies) | Flemish bond drawing (rendered still) |
| [Canvas UI](https://github.com/DavidHDev/canvas-ui) | Rotunda contour drawing (rendered still) |
| [maptoposter](https://github.com/originalankur/maptoposter) | Poster colour themes |

Used as design guidance only, with no code from them: [unslop](https://github.com/heydamir/unslop) (CC BY 4.0, Damir Sokolovsky),
[impeccable](https://github.com/pbakaus/impeccable) (also run as a linter), [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing)
(early drafts), [shadcn/ui](https://github.com/shadcn-ui/ui) (colour variable names), [anatomy](https://github.com/wheresryan22/anatomy)
(early drafts), [taste-skill](https://github.com/Leonxlnx/taste-skill) and [pixelcore](https://github.com/xikhar/pixelcore) (pixel favicon).

Type is Archivo (OFL). The layout follows the manner of [rauno.me](https://rauno.me) and [public-library.online](https://public-library.online);
no code, text or images from either are used.

[liquid-glass-js](https://github.com/dashersw/liquid-glass-js) is not used: it does the same job as Liquid Glass and needs a copy of the whole page to work.

`site/vendor/extras.js` is `scripts/extras.ts` bundled with esbuild, run beside clones of `ascii` and `liquid-glass` in `refs/`:

    npx esbuild scripts/extras.ts --bundle --format=esm --minify --outfile=site/vendor/extras.js

## Check

    node scripts/test_timeline.mjs
    pip install playwright && python3 scripts/smoke_test.py

## Credits

Inspired by the idea of mapping a discipline as a network, as in Kyle Miller's
[Architecture All At Once](https://www.architectureallatonce.com). No code, data or design is taken from it.
Data imported from Wikidata is CC0.
