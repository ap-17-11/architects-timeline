# Architecture Atlas

An interactive map of who taught, employed and influenced whom in architecture.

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

## Libraries

Copied into `site/vendor/` with their licences, so there is no build step: three.js (MIT), GSAP (GreenSock's no-charge licence),
Spectral.js (MIT), Hairline (MIT), Space Grotesk (OFL). Design review followed
[unslop](https://github.com/heydamir/unslop) (CC BY 4.0, Damir Sokolovsky) and [impeccable](https://github.com/pbakaus/impeccable);
the measured chains borrow from [dimensional-drawing](https://github.com/enesozturk/dimensional-drawing).

## Check

    pip install playwright && python3 scripts/smoke_test.py

## Credits

Inspired by the idea of mapping a discipline as a network, as in Kyle Miller's
[Architecture All At Once](https://www.architectureallatonce.com). No code, data or design is taken from it.
Data imported from Wikidata is CC0.
