#!/usr/bin/env python3
"""Build site/data/<field>.json from Wikidata (CC0): every architect, their country, styles and works.
Usage: fetch_wikidata.py architecture"""
import json, sys, time, pathlib, urllib.error, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
API = "https://query.wikidata.org/sparql"
# Continent items (Q48 is the whole of Asia), with country lists for the regions that are not whole continents. Order matters:
# the lists are tried first, so that Egypt is Africa and Mexico is Latin America.
CONTINENT = {"Q46": "Europe", "Q49": "North America", "Q15": "Africa", "Q55643": "Oceania", "Q538": "Oceania", "Q48": "Rest of Asia", "Q18": "Latin America"}
COUNTRIES = {
    "Latin America": "Q96 Q155 Q414 Q298 Q739 Q419 Q717 Q736 Q77 Q750 Q733 Q241 Q786 Q774 Q800 Q804 Q783 Q792 Q811",
    "Middle East": "Q43 Q794 Q796 Q801 Q803 Q822 Q858 Q810 Q851 Q878 Q846 Q817 Q842 Q805 Q398 Q219060",
    "South Asia": "Q668 Q843 Q902 Q854 Q837 Q889 Q917 Q826",
    "East Asia": "Q17 Q148 Q884 Q865 Q423 Q711 Q29520",
}
# A word in a Wikidata style or movement name -> the button it belongs to. First match wins.
STYLES = [("brutal", "Brutalist"), ("metabol", "Metabolist"), ("deconstruct", "Deconstructivist"), ("high-tech", "High-tech"),
          ("postmodern", "Postmodern"), ("post-modern", "Postmodern"), ("contemporary", "Contemporary"), ("neo-futur", "Contemporary"),
          ("sustainab", "Contemporary"), ("minimal", "Contemporary"), ("art nouveau", "Art Nouveau"), ("jugendstil", "Art Nouveau"),
          ("secession", "Art Nouveau"), ("modernisme", "Art Nouveau"), ("art deco", "Art Deco"), ("arts and crafts", "Arts and Crafts"),
          ("modern", "Modernist"), ("international style", "Modernist"), ("functional", "Modernist"), ("bauhaus", "Modernist"),
          ("constructiv", "Modernist"), ("expression", "Modernist"), ("rational", "Modernist"), ("ottoman", "Ottoman"),
          ("islamic", "Islamic"), ("mughal", "Islamic"), ("revival", "Revival"), ("neo-goth", "Revival"), ("neo-renaissance", "Revival"),
          ("historicis", "Revival"), ("eclectic", "Revival"), ("neoclassic", "Neoclassical"), ("classicis", "Neoclassical"),
          ("baroque", "Baroque"), ("rococo", "Baroque"), ("renaissance", "Renaissance"), ("manneris", "Renaissance"),
          ("goth", "Gothic"), ("romanesque", "Romanesque"), ("vernacular", "Vernacular")]

# Wikidata often dates a site or an older building its architect only altered; drop those.
plausible = lambda year, born: born + 15 <= year <= 2035

def style(label):
    label = label.lower()
    return next((name for word, name in STYLES if word in label), None)

def query(q, tries=6):
    body = urllib.parse.urlencode({"query": q, "format": "json"}).encode()
    req = urllib.request.Request(API, data=body, headers={"User-Agent": "architects-mapped/1.0 (https://github.com/ap-17-11/architects-timeline)"})
    for n in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return [{k: v["value"] for k, v in b.items()} for b in json.load(r)["results"]["bindings"]]
        except Exception as e:
            if n == tries - 1: raise
            wait = int(e.headers.get("Retry-After", 30)) if isinstance(e, urllib.error.HTTPError) and e.code == 429 else 10 * (n + 1)
            print("retry in", wait, "s:", e, file=sys.stderr); time.sleep(wait)

qid = lambda url: url.rsplit("/", 1)[-1]
values = lambda ids: " ".join("wd:" + i for i in ids)
batches = lambda ids, n=200: (ids[i:i + n] for i in range(0, len(ids), n))
LABEL = 'SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul,fr,de,es,it,pt,nl,ja,zh". }'

def region_of(country, continents):
    for region, ids in COUNTRIES.items():
        if country in ids.split(): return region
    return next((CONTINENT[c] for c in continents.get(country, []) if c in CONTINENT), "Elsewhere")

def build(cfg, ask=None, pause=1):
    ask = ask or query
    people = {}
    for occupation in cfg["occupations"]:
        for r in ask(f"SELECT ?p (MIN(YEAR(?b)) AS ?year) WHERE {{ ?p wdt:P106 wd:{occupation} ; wdt:P31 wd:Q5 ; wdt:P569 ?b . }} GROUP BY ?p"):
            if "year" in r: people[qid(r["p"])] = int(r["year"])
        print(occupation, len(people), file=sys.stderr)
    ids = sorted(people)

    continents = {}
    for r in ask("SELECT ?c ?k WHERE { ?c wdt:P30 ?k . }"):
        continents.setdefault(qid(r["c"]), []).append(qid(r["k"]))

    nodes = {}
    for group in batches(ids):
        for r in ask(f"""SELECT ?p ?pLabel ?c ?cLabel WHERE {{ VALUES ?p {{ {values(group)} }}
              OPTIONAL {{ ?p wdt:P27 ?c . }} {LABEL} }}"""):
            i, c = qid(r["p"]), qid(r.get("c", ""))
            if i in nodes or r.get("pLabel", i) == i: continue
            nodes[i] = dict(id=i, name=r["pLabel"], year=people[i], kind="person", styles=[],
                            country=r.get("cLabel", ""), region=region_of(c, continents))
        time.sleep(pause)
    print("named", len(nodes), file=sys.stderr)

    def tag(i, label):
        s = style(label)
        if s and i in nodes and s not in nodes[i]["styles"]: nodes[i]["styles"].append(s)

    works, seen = {}, set()
    for group in batches(sorted(nodes)):
        for r in ask(f"""SELECT ?p ?xLabel WHERE {{ VALUES ?p {{ {values(group)} }}
              {{ ?p wdt:P135 ?x . }} UNION {{ ?p wdt:P149 ?x . }} {LABEL} }}"""):
            tag(qid(r["p"]), r.get("xLabel", ""))
        for r in ask(f"""SELECT ?p ?w ?wLabel ?year ?styleLabel ?links WHERE {{ VALUES ?p {{ {values(group)} }}
              ?w wdt:P84 ?p ; wikibase:sitelinks ?links .
              OPTIONAL {{ ?w wdt:P571 ?made . }} OPTIONAL {{ ?w wdt:P1619 ?opened . }}
              BIND(YEAR(COALESCE(?opened, ?made)) AS ?year) OPTIONAL {{ ?w wdt:P149 ?style . }} {LABEL} }}"""):
            p, w = qid(r["p"]), qid(r["w"])
            tag(p, r.get("styleLabel", ""))
            if "year" not in r or r.get("wLabel", w) == w or (p, w) in seen or not plausible(int(r["year"]), people[p]): continue
            seen.add((p, w))
            works.setdefault(p, []).append((int(r["links"]), int(r["year"]), r["wLabel"]))
        time.sleep(pause)
        print("works for", len(works), file=sys.stderr)
    # The best known works of each architect, in order of year.
    top = cfg["works_per_architect"]
    works = {p: sorted([y, name] for _, y, name in sorted(w, reverse=True)[:top]) for p, w in works.items()}
    return dict(status="wikidata", note="From Wikidata (CC0).", nodes=list(nodes.values()), works=works)

def main(field):
    data = build(json.loads((ROOT / "fields" / field / "field.json").read_text()))
    if len(data["nodes"]) < 1000: sys.exit("Too few results; keeping the existing file.")
    out = ROOT / "site" / "data" / f"{field}.json"
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print(f"wrote {len(data['nodes'])} architects, {sum(map(len, data['works'].values()))} works")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "architecture")
