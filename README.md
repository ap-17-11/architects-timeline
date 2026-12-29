# Architects Mapped

**Live site: https://ap-17-11.github.io/architects-timeline/**

A project by Anantha Padmanabhan.

Architects and offices on a timeline: each name at the year of birth or founding. Choose a name and a panel opens on the
right with their projects by year.

- **Timeline**: names only, grouped by region; scroll or drag, zoom with − and +.
- **Search** by name, country or project; filter by style.
- **Covers**: the same names as a shelf of covers, filtered by region.
- **Poster**: the part of the timeline on screen as a PNG, in four colour styles.

## Data

`site/data/architecture.json` is built by the "Refresh data" action (push to the `data-import` branch, run it by hand, or
wait for the monthly run), then merged into `main` to publish. Sources:

- [Wikidata](https://www.wikidata.org) (CC0): architects with a birth year, architecture firms with a founding year, their buildings.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL, © OpenStreetMap contributors): buildings tagged with their architect.
- `fields/architecture/offices.json`: practices typed by hand. Founding years there have not been checked against sources.
- Architects' own websites: project names and links. Only links found on their own site are shown.

As of December 2026: 85,647 names (1,785 offices) and about 135,000 projects; about 28,000 names have at least one.
Entries have not been checked one by one, and many architects have no projects recorded anywhere we read.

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
