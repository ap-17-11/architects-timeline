"""Run the importer against canned answers, since the real service is only reachable online."""
import fetch_wikidata as f

def fake(q):
    E = "http://www.wikidata.org/entity/"
    if "P106" in q: return [{"p": E+"Q1", "year": "1900"}, {"p": E+"Q2", "year": "1950"}]
    if "P30" in q: return [{"c": E+"Q79", "k": E+"Q15"}]
    if "P27" in q: return [{"p": E+"Q1", "pLabel": "A", "c": E+"Q79", "cLabel": "Egypt"}, {"p": E+"Q2", "pLabel": "Q2"}]
    if "P84" in q: return [{"p": E+"Q1", "w": E+"Q9", "wLabel": "Later", "year": "1960", "links": "9", "styleLabel": "Brutalist architecture"},
                           {"p": E+"Q1", "w": E+"Q8", "wLabel": "Early", "year": "1930", "links": "1"},
                           {"p": E+"Q1", "w": E+"Q7", "wLabel": "Undated", "links": "5"}]
    return [{"p": E+"Q1", "xLabel": "modern architecture"}]

d = f.build({"occupations": ["Q42973"], "works_per_architect": 15}, ask=fake, pause=0)
[a] = d["nodes"]                                  # Q2 has no name in any language, so it is left out
assert (a["name"], a["country"], a["region"]) == ("A", "Egypt", "Africa")
assert a["styles"] == ["Modernist", "Brutalist"]
assert d["works"]["Q1"] == [[1930, "Early"], [1960, "Later"]]
assert f.style("postmodern architecture") == "Postmodern" and f.style("Gothic Revival") == "Revival"
print("ok")
