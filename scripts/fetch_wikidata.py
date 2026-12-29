#!/usr/bin/env python3
"""Build site/data/<field>.json from Wikidata (CC0): every architect, their country, styles and works.
Works also come from OpenStreetMap (ODbL), where buildings are tagged with their architect.
Usage: fetch_wikidata.py architecture"""
import json, re, sys, time, pathlib, unicodedata, urllib.error, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
API = "https://query.wikidata.org/sparql"
AGENT = "architects-mapped/1.0 (https://github.com/ap-17-11/architects-timeline)"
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
plausible = lambda year, first: first <= year <= 2035

def style(label):
    label = label.lower()
    return next((name for word, name in STYLES if word in label), None)

def query(q, tries=6):
    body = urllib.parse.urlencode({"query": q, "format": "json"}).encode()
    req = urllib.request.Request(API, data=body, headers={"User-Agent": AGENT})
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

def fold(s):
    return " ".join("".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c)).lower().split())

OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter",
            "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]

def overpass():
    """Every tagged building, asked in two smaller questions. A busy server costs us that source, not the whole run."""
    tags = []
    for key in ("architect", "architect:wikidata"):
        q = f'[out:json][timeout:600];nwr["{key}"]["name"];out tags;'
        for n, url in enumerate(OVERPASS * 3):
            try:
                req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": q}).encode(), headers={"User-Agent": AGENT})
                with urllib.request.urlopen(req, timeout=660) as r:
                    answer = json.load(r)
                if "remark" in answer: raise ValueError(answer["remark"])     # a cut-off answer
                tags += [e["tags"] for e in answer["elements"]]
                print("OpenStreetMap", key, len(answer["elements"]), "from", url, file=sys.stderr)
                break
            except Exception as e:
                print("OpenStreetMap retry:", url, e, file=sys.stderr); time.sleep(20 * (n + 1))
        else:
            print("::warning::OpenStreetMap did not answer for", key, file=sys.stderr)
    return tags

def earliest(node):
    """The first year something can be theirs: age 15, or the year an office was founded."""
    return node["year"] if node.get("office") else node["year"] + 15

def add_offices(nodes, listed):
    """Practices typed into offices.json, which Wikidata often lacks. Their websites are checked before use."""
    known = {fold(n["name"]): n for n in nodes.values()}
    for name, year, country, region, site, *_ in listed:
        n = known.get(fold(name))
        if not n:
            key = "o-" + re.sub(r"[^a-z0-9]+", "-", fold(name)).strip("-")
            n = nodes[key] = dict(id=key, name=name, year=year, kind="person", office=True, styles=["Contemporary"] if year >= 1990 else [],
                                  country=country, region=region)
        if site and not n.get("site"): n.update(site=site, check=True)

# Wikidata's "architectural firm" and its subclasses.
FIRMS = "SELECT ?p (MIN(YEAR(?b)) AS ?year) WHERE { ?p wdt:P31/wdt:P279* wd:Q4387609 ; wdt:P571 ?b . } GROUP BY ?p"

def add_by_hand(works, nodes, listed):
    """Projects typed into offices.json for practices whose sites cannot be read; they lead the list."""
    ids = {fold(n["name"]): i for i, n in nodes.items()}
    for name, *_, own in (r for r in listed if len(r) > 5):
        have = {fold(w[1]) for w in own}
        rest = [w for w in works.get(ids[fold(name)], []) if fold(w[1]) not in have]
        works[ids[fold(name)]] = sorted(own + rest, key=lambda w: (w[0] is None, w[0] or 0))

def add_osm(found, nodes, buildings):
    """Credit each tagged building to its architect: by Wikidata id, or else by a full name only one architect has."""
    names = {}
    for i, n in nodes.items(): names.setdefault(fold(n["name"]), []).append(i)
    for t in buildings:
        ids = [i for i in t.get("architect:wikidata", "").split(";") if i in nodes]
        ids = ids or [names[k][0] for a in t.get("architect", "").split(";")
                      if " " in (k := fold(a)) and len(names.get(k, [])) == 1]
        date = re.match(r"\d{4}", t.get("start_date", ""))
        for i in ids:
            year = int(date[0]) if date else None
            if year and not plausible(year, earliest(nodes[i])): continue     # probably a namesake
            found.setdefault(i, []).append((0, year, t["name"]))

def pick(found, top):
    """One entry per building name, dated and best known first; then listed by year, undated last."""
    best = {}
    for links, year, name in sorted(found, key=lambda w: (w[1] is None, -w[0])):
        best.setdefault(fold(name), [year, name])
    return sorted(list(best.values())[:top], key=lambda w: (w[0] is None, w[0] or 0, w[1]))

def build(cfg, ask=None, pause=1, buildings=None, offices=()):
    ask = ask or query
    people = {}
    for occupation in cfg["occupations"]:
        for r in ask(f"SELECT ?p (MIN(YEAR(?b)) AS ?year) WHERE {{ ?p wdt:P106 wd:{occupation} ; wdt:P31 wd:Q5 ; wdt:P569 ?b . }} GROUP BY ?p"):
            if "year" in r: people[qid(r["p"])] = int(r["year"])
        print(occupation, len(people), file=sys.stderr)
    firms = {qid(r["p"]): int(r["year"]) for r in ask(FIRMS) if "year" in r}
    firms = {i: y for i, y in firms.items() if i not in people}
    people.update(firms)
    print("firms", len(firms), file=sys.stderr)
    ids = sorted(people)

    continents = {}
    for r in ask("SELECT ?c ?k WHERE { ?c wdt:P30 ?k . }"):
        continents.setdefault(qid(r["c"]), []).append(qid(r["k"]))

    nodes = {}
    for group in batches(ids):
        for r in ask(f"""SELECT ?p ?pLabel ?c ?cLabel ?site WHERE {{ VALUES ?p {{ {values(group)} }}
              OPTIONAL {{ ?p wdt:P27|wdt:P17 ?c . }} OPTIONAL {{ ?p wdt:P856 ?site . }} {LABEL} }}"""):
            i, c = qid(r["p"]), qid(r.get("c", ""))
            if i in nodes or r.get("pLabel", i) == i: continue
            nodes[i] = dict(id=i, name=r["pLabel"], year=people[i], kind="person", styles=[],
                            country=r.get("cLabel", ""), region=region_of(c, continents))
            if i in firms: nodes[i]["office"] = True
            if r.get("site", "").startswith(("https://", "http://")): nodes[i]["site"] = r["site"]
        time.sleep(pause)
    print("named", len(nodes), file=sys.stderr)

    def tag(i, label):
        s = style(label)
        if s and i in nodes and s not in nodes[i]["styles"]: nodes[i]["styles"].append(s)

    found = {}
    for group in batches(sorted(nodes)):
        for r in ask(f"""SELECT ?p ?xLabel WHERE {{ VALUES ?p {{ {values(group)} }}
              {{ ?p wdt:P135 ?x . }} UNION {{ ?p wdt:P149 ?x . }} {LABEL} }}"""):
            tag(qid(r["p"]), r.get("xLabel", ""))
        # Buildings that name the architect (P84), and the architect's notable or designed things that are places (P625).
        for r in ask(f"""SELECT ?p ?w ?wLabel ?year ?styleLabel ?links WHERE {{ VALUES ?p {{ {values(group)} }}
              {{ ?w wdt:P84 ?p . }} UNION {{ ?p wdt:P800 ?w . ?w wdt:P625 [] . }} UNION {{ ?w wdt:P287 ?p ; wdt:P625 [] . }}
              ?w wikibase:sitelinks ?links .
              OPTIONAL {{ ?w wdt:P571 ?made . }} OPTIONAL {{ ?w wdt:P1619 ?opened . }}
              BIND(YEAR(COALESCE(?made, ?opened)) AS ?year) OPTIONAL {{ ?w wdt:P149 ?style . }} {LABEL} }}"""):
            p, w = qid(r["p"]), qid(r["w"])
            tag(p, r.get("styleLabel", ""))
            if r.get("wLabel", w) == w: continue
            year = int(r["year"]) if "year" in r else None
            if year and not plausible(year, earliest(nodes[p]) if p in nodes else people[p]): year = None     # an older building the architect altered
            found.setdefault(p, []).append((int(r["links"]), year, r["wLabel"]))
        time.sleep(pause)
        print("works for", len(found), file=sys.stderr)
    add_offices(nodes, offices)
    add_osm(found, nodes, buildings if buildings is not None else overpass())
    print("with OpenStreetMap", len(found), file=sys.stderr)
    works = {p: pick(w, cfg["works_per_architect"]) for p, w in found.items()}
    add_by_hand(works, nodes, offices)
    return dict(status="wikidata", note="From Wikidata (CC0) and OpenStreetMap contributors (ODbL).", nodes=list(nodes.values()), works=works)

def main(field):
    here = ROOT / "fields" / field
    extra = here / "offices.json"
    data = build(json.loads((here / "field.json").read_text()), offices=json.loads(extra.read_text()) if extra.exists() else ())
    if len(data["nodes"]) < 1000: sys.exit("Too few results; keeping the existing file.")
    out = ROOT / "site" / "data" / f"{field}.json"
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print(f"wrote {len(data['nodes'])} architects, {sum(map(len, data['works'].values()))} works")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "architecture")
