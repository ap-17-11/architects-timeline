# Architects

A project by Anantha Padmanabhan.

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

Third-party code in `site/vendor/` keeps its own licence file; leave those in place.

## Check

    node scripts/test_timeline.mjs
    pip install playwright && python3 scripts/smoke_test.py
