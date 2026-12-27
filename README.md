# Architecture Atlas

An interactive map of who taught, employed and influenced whom in architecture.

- Readable on a phone: labels never overlap, and tapping a name opens its connections as a list.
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

## Credits

Inspired by the idea of mapping a discipline as a network, as in Kyle Miller's
[Architecture All At Once](https://www.architectureallatonce.com). No code, data or design is taken from it.
Data imported from Wikidata is CC0.
