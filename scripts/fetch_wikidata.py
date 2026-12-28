#!/usr/bin/env python3
"""Build site/data/<field>.json from Wikidata (CC0). Usage: fetch_wikidata.py architecture"""
import json, sys, time, pathlib, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
API = "https://query.wikidata.org/sparql"
# Continent items, with country lists for the regions that are not whole continents.
CONTINENT = {"Europe": "Q46", "North America": "Q49", "Africa": "Q15", "Oceania": "Q55643"}
COUNTRIES = {
    "Latin America": "Q96 Q155 Q414 Q298 Q739 Q419 Q717 Q736 Q77 Q750 Q733 Q241 Q786 Q774 Q800 Q804 Q783 Q792 Q811",
    "Middle East": "Q43 Q794 Q796 Q801 Q803 Q822 Q858 Q810 Q851 Q878 Q846 Q817 Q842 Q805 Q398 Q219060",
    "South Asia": "Q668 Q843 Q902 Q854 Q837 Q889 Q917 Q826",
    "East Asia": "Q17 Q148 Q884 Q865 Q423 Q711",
}
# Wikidata property -> (our relation, reversed?)
PROPS = {"P1066": ("studied_under", False), "P802": ("studied_under", True),
         "P737": ("influenced_by", False), "P69": ("studied_at", False),
         "P108": ("worked_for", False), "P463": ("member_of", False), "P112": ("founded", True)}

def query(q, tries=4):
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode({"query": q, "format": "json"}),
                                 headers={"User-Agent": "architecture-atlas/0.1 (GitHub project)"})
    for n in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                return [{k: v["value"] for k, v in b.items()} for b in json.load(r)["results"]["bindings"]]
        except Exception as e:
            if n == tries - 1: raise
            print("retry:", e, file=sys.stderr); time.sleep(10 * (n + 1))

qid = lambda url: url.rsplit("/", 1)[-1]

def people(cfg, region, min_links):
    occ = " ".join("wd:" + o for o in cfg["occupations"])
    if region in CONTINENT:
        where = f"?p wdt:P27 ?c . ?c wdt:P30 wd:{CONTINENT[region]} ."
    else:
        where = f"VALUES ?c {{ {' '.join('wd:' + c for c in COUNTRIES[region].split())} }} ?p wdt:P27 ?c ."
    return query(f"""SELECT ?p ?pLabel (MIN(YEAR(?b)) AS ?year) (SAMPLE(?s) AS ?links) WHERE {{
      VALUES ?o {{ {occ} }} ?p wdt:P106 ?o ; wdt:P569 ?b ; wikibase:sitelinks ?s . {where}
      FILTER(?s >= {min_links})
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en,mul". }}
    }} GROUP BY ?p ?pLabel ORDER BY DESC(?links) LIMIT {cfg['limit_per_region']}""")

def main(field):
    cfg = json.loads((ROOT / "fields" / field / "field.json").read_text())
    nodes = {}
    for region, min_links in cfg["regions"].items():
        for r in people(cfg, region, min_links):
            i = qid(r["p"])
            nodes.setdefault(i, dict(id=i, name=r["pLabel"], year=int(r["year"]), region=region, kind="person"))
        print(region, len(nodes), file=sys.stderr); time.sleep(2)

    edges, others, ids = set(), {}, list(nodes)
    for start in range(0, len(ids), 150):
        values = " ".join("wd:" + i for i in ids[start:start + 150])
        for prop, (rel, rev) in PROPS.items():
            # For P112 the statement sits on the organisation: ?x P112 ?p
            pattern = f"?x wdt:{prop} ?p ." if prop == "P112" else f"?p wdt:{prop} ?x ."
            for r in query(f"""SELECT ?p ?x ?xLabel WHERE {{ VALUES ?p {{ {values} }} {pattern}
                  SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en,mul". }} }}"""):
                p, x = qid(r["p"]), qid(r["x"])
                a, b = (x, p) if rev and prop == "P802" else (p, x)
                if prop == "P112": a, b = p, x
                holder = x if prop == "P112" else p
                edges.add((a, rel, b, f"https://www.wikidata.org/wiki/{holder}#{prop}"))
                if x not in nodes: others[x] = r["xLabel"]
            time.sleep(1)

    works = {}
    for start in range(0, len(ids), 100):
        values = " ".join("wd:" + i for i in ids[start:start + 100])
        for r in query(f"""SELECT ?p ?w ?wLabel (MIN(YEAR(?d)) AS ?year) (SAMPLE(?s) AS ?links) WHERE {{
              VALUES ?p {{ {values} }} ?w wdt:P84 ?p ; wdt:P571|wdt:P1619 ?d ; wikibase:sitelinks ?s . FILTER(?s >= 3)
              SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en,mul". }} }} GROUP BY ?p ?w ?wLabel"""):
            works.setdefault(qid(r["p"]), []).append((int(r["links"]), int(r["year"]), r["wLabel"]))
        time.sleep(1)
    # The eight best known works of each architect, in order of year.
    works = {i: sorted([y, name] for _, y, name in sorted(w, reverse=True)[:8]) for i, w in works.items()}

    # Keep schools, practices and groups that connect at least two people.
    degree = {}
    for a, _, b, _ in edges:
        for i in (a, b):
            if i in others: degree[i] = degree.get(i, 0) + 1
    keep = [i for i, d in degree.items() if d >= 2]
    for start in range(0, len(keep), 200):
        values = " ".join("wd:" + i for i in keep[start:start + 200])
        for r in query(f"""SELECT ?x (MIN(YEAR(?d)) AS ?year) WHERE {{ VALUES ?x {{ {values} }}
              ?x wdt:P571 ?d . }} GROUP BY ?x"""):
            i = qid(r["x"])
            nodes[i] = dict(id=i, name=others[i], year=int(r["year"]), region="Institutions", kind="organisation")

    out_edges = [dict(zip(("from", "type", "to", "source"), e)) for e in sorted(edges)
                 if e[0] in nodes and e[2] in nodes]
    if len(nodes) < 100: sys.exit("Too few results; keeping the existing file.")
    out = ROOT / "site" / "data" / f"{field}.json"
    out.write_text(json.dumps(dict(status="wikidata", note="From Wikidata (CC0).",
                   nodes=list(nodes.values()), edges=out_edges, works=works), ensure_ascii=False, separators=(",", ":")))
    print(f"wrote {len(nodes)} nodes, {len(out_edges)} links")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "architecture")
