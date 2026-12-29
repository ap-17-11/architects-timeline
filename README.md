# Architects Mapped

**Live site: https://ap-17-11.github.io/architects-timeline/**

A project by Anantha Padmanabhan.

Architects on a timeline: each name at the year they were born, with a line to every building at the year it was finished.

- **Timeline**: grouped by region; scroll or drag, zoom with − and +. A drafting cursor snaps to names and buildings.
- **Search** by name, country or building; filter by style.
- **Covers**: the same architects as a shelf of covers, filtered by region.
- **Poster**: the part of the timeline on screen as a PNG, in four colour styles.

## Data

`site/data/architecture.json` currently holds a **hand-entered starter set of 74 architects that has not been checked against sources**.

`scripts/fetch_wikidata.py` replaces it with every architect Wikidata records with a birth year, with country, style and
up to 15 works each. It has not yet been run against the live service. To run it on GitHub, push any commit to the
`data-import` branch; the result is committed back to that branch.

## Run locally

    python3 -m http.server -d site

## Publish

Settings > Pages > Source: GitHub Actions.

## Adding a field

Add `fields/<name>/field.json` with its Wikidata occupation IDs, run the importer, and point the site at the new data file.
The title and data path in `site/` are still architecture-specific.

Third-party code in `site/vendor/` keeps its own licence file; leave those in place.

## Check

    node scripts/test_timeline.mjs && python3 scripts/test_import.py
    pip install playwright && python3 scripts/smoke_test.py
