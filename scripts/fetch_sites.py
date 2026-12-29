#!/usr/bin/env python3
"""Visit each architect's official website: link their projects to the matching page, and add projects
we did not have. Only names and links are kept. Usage: fetch_sites.py architecture"""
import collections, concurrent.futures, html.parser, ipaddress, json, pathlib, re, socket, sys, time, urllib.parse, urllib.request, urllib.robotparser
from fetch_wikidata import AGENT, ROOT, fold

# Folders that architects commonly keep project pages in, in several languages.
SECTION = r"(projects?|works?|portfolio|projekte?|obras?|proyectos?|projetos?|projets?|progetti|realisations?|realizacje|buildings)"
INDEX = re.compile(SECTION + r"|referen", re.I)
PROJECT = re.compile(r"/" + SECTION + r"/([^/?#]{3,})/?$", re.I)
# Link text that is navigation or a category, not a project.
DULL = re.compile(r"^(all|view|more|read|see|next|prev|previous|back|home|menu|contact|about|news|projects?|works?|portfolio|selected|"
                  r"residential|commercial|public|cultural|education|office|offices|housing|interiors?|landscape|urban|archive|en|de|fr|"
                  r"\d+|page \d+)( (all|more|projects?|works?|page))?$", re.I)
# Places that are not an architect's own website.
NOT_OWN = re.compile(r"(^|\.)(wikipedia|wikimedia|facebook|instagram|linkedin|twitter|x|youtube|vimeo|pinterest|google|archinform|"
                     r"archive|emporis|behance|archdaily|dezeen)\.[a-z.]+$")

def clean(label, url):
    """A usable project title for a link, or None if it leads to a listing or names nothing."""
    path = urllib.parse.unquote(urllib.parse.urlsplit(url).path).rstrip("/")
    if re.search(r"/(category|tag|page|kategorie)/|/(thumbnails|images?|gallery|index)$", path, re.I): return None
    label = re.sub(r"^(meer over|read more( about)?|view( project)?|mehr zu)\s*:?\s*", "", " ".join(label.split()), flags=re.I)
    # Whole cards, file names and photo credits make bad titles: fall back to the words in the address.
    if "Project Project" in label or len(label.split()) > 12 or re.search(r"_|\.(jpe?g|png)\b|^c |©", label, re.I):
        label = re.sub(r"[-_]+", " ", path.rsplit("/", 1)[-1]).strip()
        label = re.sub(r"^[\d ]+", "", label)
        label = label[:1].upper() + label[1:]
    label = re.sub(r"^(.{4,}?) \1(?!\w)", r"\1", label)        # a card that prints its title twice
    label = re.sub(r"\s+images?$", "", label, flags=re.I)[:90]
    if not re.search(r"[^\W\d_]{3}", label) or DULL.match(label) or re.match(r"^(all|images?|im[aá]genes|gallery)\b[ \d]*$", label, re.I): return None
    return label

class Links(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(); self.links, self.href, self.words, self.label = [], None, [], ""
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a": self.href, self.words, self.label = a.get("href"), [], a.get("title") or a.get("aria-label") or ""
        elif tag == "img" and self.href: self.label = self.label or a.get("alt") or ""
    def handle_data(self, data):
        if self.href: self.words.append(data)
    def handle_endtag(self, tag):
        if tag == "a" and self.href:
            self.links.append((self.href, " ".join(" ".join(self.words).split()) or self.label.strip())); self.href = None

host = lambda url: (urllib.parse.urlsplit(url).hostname or "").removeprefix("www.")

def public(url):
    """Addresses come from a wiki anyone can edit, so never follow one into a private network."""
    p = urllib.parse.urlsplit(url)
    return p.scheme in ("http", "https") and bool(p.hostname) and all(
        ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(p.hostname, None))

def get(url, kind="html"):
    """(final address, text), or (address, "") for anything unreadable."""
    try:
        if not public(url): return url, ""
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": AGENT}), timeout=10) as r:
            if not public(r.url) or kind not in r.headers.get("Content-Type", ""): return url, ""
            return r.url, r.read(1_500_000 if kind == "html" else 3_000_000).decode(r.headers.get_content_charset() or "utf-8", "replace")
    except Exception:       # thousands of old sites fail in every possible way; skip and carry on
        return url, ""

def crawl(site, get=get, name=None):
    """{page address: link text} for links on the home page and up to six project index pages."""
    start, text = get(site)
    # A typed-in website must say the office's name, or it may belong to someone else.
    if not text or (name and re.findall(r"\w{2,}|\w", fold(name))[0] not in fold(text + " " + start)): return {}
    deadline = time.monotonic() + 60
    robots = urllib.robotparser.RobotFileParser()
    robots.parse(get(urllib.parse.urljoin(start, "/robots.txt"), "text/plain")[1].splitlines())
    seen, out, queue = set(), {}, [(start, text)]
    while queue and len(seen) < 7 and time.monotonic() < deadline:
        base, text = queue.pop(0)
        seen.add(base)
        page = Links()
        try: page.feed(text)
        except Exception: continue
        for href, label in page.links:
            try: url = urllib.parse.urljoin(base, href.strip()).split("#")[0]
            except ValueError: continue
            if not url.startswith(("http://", "https://")) or host(url) != host(start) or not robots.can_fetch(AGENT, url): continue
            if label and (url not in out or not out[url]): out[url] = label
            if (INDEX.search(urllib.parse.urlsplit(url).path) or INDEX.search(label)) and not PROJECT.search(url) \
                    and url not in seen and len(seen) + len(queue) < 7 and url not in [q[0] for q in queue]:
                queue.append(get(url))
    # Sites drawn by scripts show no links, but their sitemap still lists the project pages.
    todo, read = [urllib.parse.urljoin(start, "/sitemap.xml")], 0
    while todo and read < 6 and time.monotonic() < deadline:
        read += 1
        for url in re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", get(todo.pop(0), "xml")[1]):
            url = url.replace("&amp;", "&")
            if host(url) != host(start) or not robots.can_fetch(AGENT, url): continue
            if url.endswith(".xml"): todo.append(url)
            elif (found := PROJECT.search(url)) and url not in out:
                words = re.sub(r"[-_]+", " ", urllib.parse.unquote(found[2])).strip()
                if re.search(r"[^\W\d]{3}", words) and "." not in words: out[url] = words[:1].upper() + words[1:]
    return out

def apply(works, pages, harvest, limit=30):
    """Give each known work its page on the site; then, if the site is the architect's own, add the others."""
    slug = lambda s: re.sub(r"[^a-z0-9]+", "-", fold(s)).strip("-")
    used = set()
    for w in works:
        name, key = fold(w[1]), slug(w[1])
        for url, label in pages.items():
            text = fold(label)
            last = slug(urllib.parse.unquote(urllib.parse.urlsplit(url).path.rstrip("/").rsplit("/", 1)[-1]))
            if url not in used and (text == name or (len(name) > 7 and name in text) or (len(key) > 7 and (last == key or key in last))):
                w[2:] = [url]; used.add(url); break
    added = 0
    for url, label in pages.items() if harvest else []:
        if added >= limit or url in used or not PROJECT.search(urllib.parse.urlsplit(url).path): continue
        label = clean(label, url)
        if not label or any(fold(label) == fold(w[1]) for w in works): continue
        works.append([None, label, url]); added += 1
    return works

def main(field):
    path = ROOT / "site" / "data" / f"{field}.json"
    data = json.loads(path.read_text())
    sites = collections.defaultdict(list)
    for n in data["nodes"]:
        if n.get("site") and not NOT_OWN.search(host(n["site"])): sites[n["site"]].append(n["id"])
    # A domain shared by many people is a school or a directory, so its links are not theirs.
    checked = {n["site"]: n["name"] for n in data["nodes"] if n.pop("check", False) and n.get("site")}
    owners = collections.Counter()
    for site, ids in sites.items(): owners[host(site)] += len(ids)
    print(len(sites), "websites", file=sys.stderr)
    linked = added = 0
    with concurrent.futures.ThreadPoolExecutor(32) as pool:
        jobs = {pool.submit(crawl, s, name=checked.get(s)): s for s in sites}
        for done, job in enumerate(concurrent.futures.as_completed(jobs), 1):
            site = jobs[job]
            pages = job.result() if not job.exception() else {}
            for i in sites[site] if pages else []:
                works = data["works"].get(i, [])
                before = len(works)
                apply(works, pages, harvest=owners[host(site)] <= 3)
                added += len(works) - before
                linked += sum(len(w) > 2 for w in works)
                if works: data["works"][i] = works
            if done % 500 == 0: print(done, "sites;", linked, "linked;", added, "added", file=sys.stderr)
    # A typed-in address that did not answer with the office's name is not shown.
    reached = {jobs[j] for j in jobs if not j.exception() and j.result()}
    for n in data["nodes"]:
        if n.get("site") in checked and n["site"] not in reached: del n["site"]
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print(f"linked {linked} projects, added {added} from websites; {len(data['works'])} architects have works")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "architecture")
