"""Run the importer against canned answers, since the real service is only reachable online."""
import fetch_wikidata as f

def fake(q):
    E = "http://www.wikidata.org/entity/"
    if "Q4387609" in q: return []
    if "P106" in q: return [{"p": E+"Q1", "year": "1900"}, {"p": E+"Q2", "year": "1950"}]
    if "P30" in q: return [{"c": E+"Q79", "k": E+"Q15"}]
    if "P27" in q: return [{"p": E+"Q1", "pLabel": "Ada Lovelace", "site": "javascript:x", "c": E+"Q79", "cLabel": "Egypt"}, {"p": E+"Q2", "pLabel": "Q2"}]
    if "P84" in q: return [{"p": E+"Q1", "w": E+"Q9", "wLabel": "Later", "year": "1960", "links": "9", "styleLabel": "Brutalist architecture"},
                           {"p": E+"Q1", "w": E+"Q6", "wLabel": "Too old", "year": "1800", "links": "0"},
                           {"p": E+"Q1", "w": E+"Q8", "wLabel": "Early", "year": "1930", "links": "1"},
                           {"p": E+"Q1", "w": E+"Q7", "wLabel": "Undated", "links": "5"}]
    return [{"p": E+"Q1", "xLabel": "modern architecture"}]

d = f.build({"occupations": ["Q42973"], "works_per_architect": 15}, ask=fake, pause=0,
            buildings=[{"name": "Tagged", "architect:wikidata": "Q1", "start_date": "1970-05"}, {"name": "later", "architect:wikidata": "Q1"},
                       {"name": "By name", "architect": "Someone Else; Ada  Lóvelace"}, {"name": "Namesake", "architect": "Ada Lovelace", "start_date": "1700"}])
[a] = d["nodes"]                                  # Q2 has no name in any language, so it is left out
assert (a["name"], a["country"], a["region"]) == ("Ada Lovelace", "Egypt", "Africa")
assert "site" not in a
assert a["styles"] == ["Modernist", "Brutalist"]
assert d["works"]["Q1"] == [[1930, "Early"], [1960, "Later"], [1970, "Tagged"], [None, "By name"], [None, "Too old"], [None, "Undated"]]
assert f.style("postmodern architecture") == "Postmodern" and f.style("Gothic Revival") == "Revival"

offices = {}
f.add_offices(offices, [["New Office", 2007, "France", "Europe", "https://ada.example/"]])
assert offices["o-new-office"]["office"] and f.earliest(offices["o-new-office"]) == 2007

import fetch_sites as s
assert s.clean("Images", "https://a.example/projects/thumbnails") is None
assert s.clean("Meer over: Westwijk", "https://a.example/work/westwijk") == "Westwijk"
assert s.clean("c M Pozzi Project Project 715 Heath Street", "https://a.example/projects/715-heath-street/") == "Heath street"
assert s.clean("Namami Gange Namami Gange Prayagraj", "https://a.example/projects/n") == "Namami Gange Prayagraj"
assert s.clean("Morphogenesis Image", "https://a.example/projects/m") == "Morphogenesis"
by_hand = {}
f.add_by_hand(by_hand, offices, [["New Office", 2007, "France", "Europe", "", [[2014, "Hall"]]]])
assert by_hand["o-new-office"] == [[2014, "Hall"]]
web = {"https://ada.example/": '<a href="/projects">Projects</a><a href="https://other.example/projects/x">Elsewhere</a>',
       "https://ada.example/projects": '<a href="/projects/later-house"><img alt="Later"></a><a href="/projects/new-hall">New Hall</a>'
                                        '<a href="/projects/residential">Residential</a><a href="/projects/private/plan">Secret Plan</a>',
       "https://ada.example/robots.txt": "User-agent: *\nDisallow: /projects/private"}
fake_get = lambda u, kind="html": (u, web.get(u, ""))
web["https://ada.example/sitemap.xml"] = "<loc>https://ada.example/works/old-mill</loc><loc>https://evil.example/works/x</loc>"
assert s.crawl("https://ada.example/", get=fake_get, name="Somebody Else") == {}
pages = s.crawl("https://ada.example/", get=fake_get)
assert pages.pop("https://ada.example/works/old-mill") == "Old mill" and not any("evil" in u for u in pages)
assert "https://other.example/projects/x" not in pages and not any("private" in u for u in pages)
works = s.apply([[1960, "Later"]], pages, harvest=True)
assert works == [[1960, "Later", "https://ada.example/projects/later-house"], [None, "New Hall", "https://ada.example/projects/new-hall"]], works
assert not s.public("http://127.0.0.1/") and not s.public("file:///etc/passwd")
print("ok")
