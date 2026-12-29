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

# id|completion year Name; ...  Hand-entered, not yet checked against sources.
works_text="""
brunelleschi|1436 Florence Cathedral dome; 1445 Ospedale degli Innocenti; 1461 Pazzi Chapel
alberti|1470 Santa Maria Novella facade; 1472 Sant'Andrea, Mantua
sinan|1548 Şehzade Mosque; 1557 Süleymaniye Mosque; 1575 Selimiye Mosque
palladio|1559 Villa Barbaro; 1570 Palazzo Chiericati; 1580 Teatro Olimpico
ledoux|1779 Royal Saltworks, Arc-et-Senans
schinkel|1821 Konzerthaus Berlin; 1830 Altes Museum; 1836 Bauakademie
semper|1841 Dresden Opera House; 1888 Burgtheater
richardson|1877 Trinity Church, Boston; 1887 Marshall Field Store; 1888 Allegheny Courthouse
wagner|1899 Majolikahaus; 1907 Kirche am Steinhof; 1912 Postal Savings Bank
gaudi|1888 Palau Güell; 1906 Casa Batlló; 1912 Casa Milà; 1914 Park Güell
sullivan|1889 Auditorium Building; 1891 Wainwright Building; 1904 Carson Pirie Scott Store
wright|1910 Robie House; 1923 Imperial Hotel, Tokyo; 1937 Fallingwater; 1939 Johnson Wax Building; 1959 Guggenheim Museum
behrens|1909 AEG Turbine Factory
loos|1910 Goldman & Salatsch Building; 1928 Villa Müller
morgan|1913 Asilomar buildings; 1947 Hearst Castle
perret|1903 Rue Franklin apartments; 1913 Théâtre des Champs-Élysées; 1923 Notre-Dame du Raincy
gropius|1913 Fagus Factory; 1926 Bauhaus Dessau; 1938 Gropius House; 1963 Pan Am Building
mies|1929 Barcelona Pavilion; 1930 Villa Tugendhat; 1951 Farnsworth House; 1956 Crown Hall; 1958 Seagram Building; 1968 Neue Nationalgalerie
corbusier|1931 Villa Savoye; 1952 Unité d'Habitation; 1955 Ronchamp chapel; 1955 Chandigarh High Court; 1960 La Tourette; 1963 Carpenter Center
neutra|1929 Lovell Health House; 1946 Kaufmann Desert House
aalto|1933 Paimio Sanatorium; 1935 Viipuri Library; 1939 Villa Mairea; 1952 Säynätsalo Town Hall; 1971 Finlandia Hall
fathy|1948 New Gourna Village
kahn|1953 Yale Art Gallery; 1965 Salk Institute; 1972 Kimbell Art Museum; 1982 National Assembly, Dhaka
breuer|1958 UNESCO Headquarters; 1961 Saint John's Abbey Church; 1966 Whitney Museum
barragan|1948 Barragán House; 1968 Cuadra San Cristóbal; 1976 Gilardi House
maekawa|1961 Tokyo Bunka Kaikan
sakakura|1937 Japan Pavilion, Paris; 1951 Kamakura Museum of Modern Art
johnson|1949 Glass House; 1984 AT&T Building
niemeyer|1943 Pampulha church; 1958 Palácio da Alvorada; 1960 National Congress, Brasília; 1970 Brasília Cathedral; 1996 Niterói Museum
costa|1943 Ministry of Education, Rio; 1960 Brasília Pilot Plan
tange|1955 Hiroshima Peace Museum; 1964 Yoyogi National Gymnasium; 1964 St Mary's Cathedral, Tokyo; 1991 Tokyo Metropolitan Government
drew|1960 Chandigarh housing and schools
fry|1959 University College Ibadan
bobardi|1951 Glass House, São Paulo; 1968 São Paulo Museum of Art; 1986 SESC Pompéia
saarinen|1956 General Motors Technical Center; 1962 TWA Flight Center; 1962 Dulles Airport; 1965 Gateway Arch
deSilva|1951 Karunaratne House
bawa|1962 Ena de Silva House; 1982 Sri Lankan Parliament; 1998 Lunuganga garden
utzon|1973 Sydney Opera House; 1976 Bagsværd Church; 1982 Kuwait National Assembly
rudolph|1963 Yale Art and Architecture Building
pei|1978 East Building, National Gallery; 1989 Louvre Pyramid; 1990 Bank of China Tower; 2008 Museum of Islamic Art
venturi|1964 Vanna Venturi House; 1991 Sainsbury Wing
doshi|1962 CEPT School of Architecture; 1980 Sangath studio; 1986 Aranya housing; 1994 Amdavad ni Gufa
correa|1963 Gandhi Ashram Museum; 1983 Kanchanjunga Apartments; 1992 Jawahar Kala Kendra
maki|1969 Hillside Terrace, first phase; 1985 Spiral; 2013 4 World Trade Center
isozaki|1974 Gunma Museum of Modern Art; 1986 MOCA Los Angeles
kurokawa|1972 Nakagin Capsule Tower; 2007 National Art Center Tokyo
gehry|1978 Gehry House; 1989 Vitra Design Museum; 1997 Guggenheim Bilbao; 2003 Disney Concert Hall; 2014 Fondation Louis Vuitton
rossi|1974 Gallaratese housing; 1979 Teatro del Mondo; 1984 San Cataldo Cemetery
scottbrown|1991 Sainsbury Wing
eisenman|1989 Wexner Center; 2005 Memorial to the Murdered Jews
rogers|1977 Centre Pompidou; 1986 Lloyd's Building; 1999 Millennium Dome; 2005 Madrid Barajas T4
foster|1978 Sainsbury Centre; 1986 HSBC Building, Hong Kong; 1999 Reichstag dome; 2004 30 St Mary Axe; 2004 Millau Viaduct
piano|1977 Centre Pompidou; 1986 Menil Collection; 1994 Kansai Airport; 1998 Tjibaou Cultural Centre; 2012 The Shard
siza|1966 Leça swimming pools; 1998 Portugal Pavilion; 2008 Iberê Camargo Museum
moneo|1986 Museum of Roman Art, Mérida; 1999 Kursaal; 2002 Los Angeles Cathedral
ito|1984 Silver Hut; 1986 Tower of Winds; 2001 Sendai Mediatheque; 2016 Taichung Opera House
ando|1976 Azuma House; 1989 Church of the Light; 1992 Benesse House; 2004 Chichu Art Museum
koolhaas|1992 Kunsthal Rotterdam; 2004 Seattle Central Library; 2005 Casa da Música; 2012 CCTV Headquarters
tschumi|1987 Parc de la Villette follies; 2009 Acropolis Museum
libeskind|1999 Jewish Museum Berlin; 2002 Imperial War Museum North
zumthor|1996 Therme Vals; 1997 Kunsthaus Bregenz; 2007 Bruder Klaus Chapel
murcutt|1983 Ball-Eastaway House; 1999 Boyd Education Centre
hadid|1993 Vitra Fire Station; 2009 MAXXI; 2010 Guangzhou Opera House; 2012 Heydar Aliyev Center
sejima|2004 21st Century Museum, Kanazawa; 2009 Serpentine Pavilion; 2010 Rolex Learning Center
nishizawa|2008 Towada Art Center; 2010 Teshima Art Museum
ishigami|2008 KAIT Workshop; 2018 Art Biotop Water Garden
fujimoto|2008 Final Wooden House; 2011 House NA; 2013 Serpentine Pavilion
wangshu|2007 Xiangshan Campus; 2008 Ningbo History Museum
kere|2001 Gando Primary School; 2017 Serpentine Pavilion
adjaye|2005 Idea Store Whitechapel; 2016 African American History Museum
ingels|2010 8 House; 2016 VIA 57 West; 2019 CopenHill
gang|2009 Aqua Tower; 2020 St. Regis Chicago
aravena|2004 Quinta Monroy housing; 2014 UC Innovation Center
"""
works={}
for line in works_text.strip().split("\n"):
    i,items=line.split("|")
    works[i]=sorted([int(x[:4]),x[5:]] for x in items.split("; "))
assert set(works) <= {n["id"] for n in nodes}
countries_text="""
Italy: brunelleschi alberti palladio rossi piano
Turkey: sinan
France: ledoux violletleduc perret
Germany: schinkel semper behrens gropius mies
Austria: wagner loos
Spain: gaudi moneo
Switzerland: corbusier zumthor tschumi
Finland: aalto saarinen
Egypt: fathy
Hungary: breuer
Mexico: barragan
Japan: maekawa sakakura tange maki isozaki kurokawa ito ando sejima nishizawa ishigami fujimoto
Brazil: niemeyer costa bobardi
United Kingdom: drew fry rogers foster hadid adjaye
Sri Lanka: deSilva bawa
Denmark: utzon ingels
India: doshi correa
United States: richardson sullivan wright morgan neutra kahn johnson rudolph pei venturi scottbrown gehry eisenman libeskind gang
Netherlands: koolhaas
Portugal: siza
Australia: murcutt
China: wangshu
Burkina Faso: kere
Chile: aravena
"""
styles_text="""
Renaissance: brunelleschi alberti palladio sinan
Ottoman: sinan
Neoclassical: ledoux schinkel
Revival: schinkel semper violletleduc richardson wagner morgan
Art Nouveau: wagner gaudi sullivan
Arts and Crafts: morgan wright
Modernist: sullivan behrens loos perret wright gropius mies corbusier neutra aalto kahn breuer barragan maekawa johnson niemeyer costa sakakura tange drew fry bobardi saarinen deSilva utzon rudolph pei doshi correa siza bawa fathy
Brutalist: corbusier breuer rudolph tange bobardi doshi kahn maekawa
Metabolist: tange maki isozaki kurokawa
Vernacular: fathy bawa deSilva murcutt wangshu kere
Postmodern: johnson venturi scottbrown rossi moneo isozaki
Deconstructivist: gehry eisenman koolhaas tschumi libeskind hadid
High-tech: rogers foster piano
Contemporary: ito ando koolhaas zumthor murcutt hadid sejima nishizawa ishigami fujimoto wangshu kere adjaye ingels gang aravena gehry foster piano siza moneo libeskind
"""
countries={i:c for c,ids in (l.split(": ") for l in countries_text.strip().split("\n")) for i in ids.split()}
styles={}
for style, ids in (l.split(": ") for l in styles_text.strip().split("\n")):
    for i in ids.split(): styles.setdefault(i, []).append(style)
for n in nodes:
    if n["kind"]=="person":
        n["country"]=countries[n["id"]]
        n["styles"]=styles.get(n["id"], [])
out=pathlib.Path(__file__).parents[1]/"site/data/architecture.json"
out.write_text(json.dumps(dict(status="starter",note="Hand-entered starter set. Not yet checked against sources.",nodes=[n for n in nodes if n["kind"]=="person"],works=works),ensure_ascii=False,indent=1))
print(len(countries),len(works))
