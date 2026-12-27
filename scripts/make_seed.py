"""Writes the hand-entered starter set. Replaced by scripts/fetch_wikidata.py output."""
import json, pathlib
R={"eu":"Europe","na":"North America","la":"Latin America","af":"Africa","me":"Middle East","sa":"South Asia","ea":"East Asia","oc":"Oceania"}
people="""
brunelleschi|Filippo Brunelleschi|1377|eu
alberti|Leon Battista Alberti|1404|eu
palladio|Andrea Palladio|1508|eu
sinan|Mimar Sinan|1490|me
ledoux|Claude-Nicolas Ledoux|1736|eu
schinkel|Karl Friedrich Schinkel|1781|eu
semper|Gottfried Semper|1803|eu
violletleduc|Eugène Viollet-le-Duc|1814|eu
richardson|H. H. Richardson|1838|na
wagner|Otto Wagner|1841|eu
gaudi|Antoni Gaudí|1852|eu
sullivan|Louis Sullivan|1856|na
wright|Frank Lloyd Wright|1867|na
behrens|Peter Behrens|1868|eu
loos|Adolf Loos|1870|eu
morgan|Julia Morgan|1872|na
perret|Auguste Perret|1874|eu
gropius|Walter Gropius|1883|eu
mies|Ludwig Mies van der Rohe|1886|eu
corbusier|Le Corbusier|1887|eu
neutra|Richard Neutra|1892|na
aalto|Alvar Aalto|1898|eu
fathy|Hassan Fathy|1900|af
kahn|Louis Kahn|1901|na
breuer|Marcel Breuer|1902|eu
barragan|Luis Barragán|1902|la
maekawa|Kunio Maekawa|1905|ea
johnson|Philip Johnson|1906|na
niemeyer|Oscar Niemeyer|1907|la
costa|Lúcio Costa|1902|la
sakakura|Junzo Sakakura|1901|ea
tange|Kenzo Tange|1913|ea
drew|Jane Drew|1911|eu
fry|Maxwell Fry|1899|eu
bobardi|Lina Bo Bardi|1914|la
saarinen|Eero Saarinen|1910|na
deSilva|Minnette de Silva|1918|sa
bawa|Geoffrey Bawa|1919|sa
utzon|Jørn Utzon|1918|eu
rudolph|Paul Rudolph|1918|na
pei|I. M. Pei|1917|na
venturi|Robert Venturi|1925|na
doshi|B. V. Doshi|1927|sa
correa|Charles Correa|1930|sa
maki|Fumihiko Maki|1928|ea
isozaki|Arata Isozaki|1931|ea
kurokawa|Kisho Kurokawa|1934|ea
gehry|Frank Gehry|1929|na
rossi|Aldo Rossi|1931|eu
scottbrown|Denise Scott Brown|1931|na
eisenman|Peter Eisenman|1932|na
rogers|Richard Rogers|1933|eu
foster|Norman Foster|1935|eu
piano|Renzo Piano|1937|eu
siza|Álvaro Siza|1933|eu
moneo|Rafael Moneo|1937|eu
ito|Toyo Ito|1941|ea
ando|Tadao Ando|1941|ea
koolhaas|Rem Koolhaas|1944|eu
tschumi|Bernard Tschumi|1944|eu
libeskind|Daniel Libeskind|1946|na
zumthor|Peter Zumthor|1943|eu
murcutt|Glenn Murcutt|1936|oc
hadid|Zaha Hadid|1950|me
sejima|Kazuyo Sejima|1956|ea
nishizawa|Ryue Nishizawa|1966|ea
ishigami|Junya Ishigami|1974|ea
fujimoto|Sou Fujimoto|1971|ea
wangshu|Wang Shu|1963|ea
kere|Francis Kéré|1965|af
adjaye|David Adjaye|1966|af
ingels|Bjarke Ingels|1974|eu
gang|Jeanne Gang|1964|na
aravena|Alejandro Aravena|1967|la
"""
places="""
bauhaus|Bauhaus|1919|eu|school
aaschool|Architectural Association|1847|eu|school
harvardgsd|Harvard GSD|1936|na|school
oma|OMA|1975|eu|practice
sanaa|SANAA|1995|ea|practice
ciam|CIAM|1928|eu|group
metabolism|Metabolism|1960|ea|group
"""
# from | relation | to
links="""
wright worked_for sullivan
gropius worked_for behrens
mies worked_for behrens
corbusier worked_for behrens
corbusier worked_for perret
neutra worked_for wright
breuer studied_at bauhaus
gropius founded bauhaus
mies taught_at bauhaus
breuer taught_at bauhaus
gropius taught_at harvardgsd
breuer taught_at harvardgsd
johnson studied_at harvardgsd
rudolph studied_at harvardgsd
pei studied_at harvardgsd
maki studied_at harvardgsd
maekawa worked_for corbusier
sakakura worked_for corbusier
doshi worked_for corbusier
tange worked_for maekawa
drew worked_for corbusier
fry worked_for corbusier
niemeyer worked_for costa
doshi worked_for kahn
isozaki worked_for tange
kurokawa studied_at metabolism
maki member_of metabolism
kurokawa member_of metabolism
corbusier member_of ciam
gropius member_of ciam
venturi worked_for saarinen
venturi worked_for kahn
utzon worked_for aalto
moneo worked_for utzon
piano worked_for kahn
hadid studied_at aaschool
koolhaas studied_at aaschool
libeskind worked_for eisenman
hadid worked_for oma
koolhaas founded oma
ito worked_for kurokawa
sejima worked_for ito
nishizawa worked_for sejima
sejima founded sanaa
nishizawa founded sanaa
ishigami worked_for sejima
ingels worked_for oma
gang worked_for oma
gang studied_at harvardgsd
"""
links=links.replace("kurokawa studied_at metabolism\n","")
nodes=[]
for l in people.split("\n"):
    if l.strip():
        i,n,y,r=l.split("|"); nodes.append(dict(id=i,name=n,year=int(y),region=R[r],kind="person"))
for l in places.split("\n"):
    if l.strip():
        i,n,y,r,k=l.split("|"); nodes.append(dict(id=i,name=n,year=int(y),region=R[r],kind=k))
edges=[dict(zip(("from","type","to"),l.split())) for l in links.split("\n") if l.strip()]
out=pathlib.Path(__file__).parents[1]/"site/data/architecture.json"
out.write_text(json.dumps(dict(status="starter",note="Hand-entered starter set. Not yet checked against sources.",nodes=nodes,edges=edges),ensure_ascii=False,indent=1))
print(len(nodes),len(edges))
