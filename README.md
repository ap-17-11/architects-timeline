# Architecture Atlas

An interactive map of who taught, employed and influenced whom in architecture.

- **Covers**: every entry on the front page, most connected first; search or pick a region.
- **Map and Model**: a flat timeline that tips into a 3D drawing, where taller columns have more connections.
- **Play history**: watch names appear by birth year.
- **Save poster**: a PNG of the current view.
- Readable on a phone: tapping a name opens its connections as a list.
- **Connect two**: the shortest chain between any two entries.
- Lineage: a person's teachers and employers, then theirs.
- Wider coverage: inclusion thresholds are set per region in `fields/architecture/field.json`.

## Data

`site/data/architecture.json` currently holds a **hand-entered starter set that has not been checked against sources**.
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
| [three.js](https://github.com/mrdoob/three.js) | The map and model |
| [ShaderGradient](https://github.com/ruucm/shadergradient) | Background: its noise and colour mix, ported to plain three.js |
| [GSAP](https://github.com/greensock/GSAP) | Camera and history animation |
| [Spectral.js](https://github.com/rvanwijnen/spectral.js) | Line colours mixed like pigment |
| [Liquid Glass](https://github.com/bilalgursen/liquid-glass) | Theme button |
| [Looseleaf](https://github.com/kevintngo/looseleaf) | Sun and moon icons, drawn after theirs |
| [liquid-logo](https://github.com/collidingScopes/liquid-logo) | Liquid-metal header mark |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Motion: press, hover and panel timing |
| [css-doodle](https://github.com/css-doodle/css-doodle) | A tile mark for each entry |
| [ascii](https://github.com/bas3line/ascii) | Contour map when nothing is found |
| [Tegaki](https://github.com/gkurt/tegaki) | Handwritten note in About |
| [Hairline](https://github.com/lucasmarkes/hairline) | Line figure in About |
| [glsl-studies](https://github.com/gokayfem/glsl-studies) | Flemish bond drawing (rendered still) |
| [Canvas UI](https://github.com/DavidHDev/canvas-ui) | Rotunda contour drawing (rendered still) |
| [maptoposter](https://github.com/originalankur/maptoposter) | Poster colour themes |

Used as design guidance only, with no code from them: [unslop](https://github.com/heydamir/unslop) (CC BY 4.0, Damir Sokolovsky),
[impeccable](https://github.com/pbakaus/impeccable) (also run as a linter), [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing)
(measured chains), [shadcn/ui](https://github.com/shadcn-ui/ui) (colour variable names), [anatomy](https://github.com/wheresryan22/anatomy)
(the "how to read the model" figure), [taste-skill](https://github.com/Leonxlnx/taste-skill) and [pixelcore](https://github.com/xikhar/pixelcore) (pixel favicon).

Type is Archivo (OFL). The layout follows the manner of [rauno.me](https://rauno.me) and [public-library.online](https://public-library.online);
no code, text or images from either are used.

[liquid-glass-js](https://github.com/dashersw/liquid-glass-js) is not used: it does the same job as Liquid Glass and needs a copy of the whole page to work.

`site/vendor/extras.js` is `scripts/extras.ts` bundled with esbuild, run beside clones of `ascii` and `liquid-glass` in `refs/`:

    npx esbuild scripts/extras.ts --bundle --format=esm --minify --outfile=site/vendor/extras.js

## Check

    pip install playwright && python3 scripts/smoke_test.py

## Credits

Inspired by the idea of mapping a discipline as a network, as in Kyle Miller's
[Architecture All At Once](https://www.architectureallatonce.com). No code, data or design is taken from it.
Data imported from Wikidata is CC0.
