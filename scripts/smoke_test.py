"""Open the site in a browser and exercise the main controls. Needs: pip install playwright."""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright

site = pathlib.Path(__file__).resolve().parents[1] / "site"
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(site)))
threading.Thread(target=server.serve_forever, daemon=True).start()
shots = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    for name, w, h, scheme in [("desk", 1280, 800, "light"), ("phone", 390, 780, "dark")]:
        page = browser.new_page(viewport={"width": w, "height": h}, color_scheme=scheme, accept_downloads=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type in ("error", "warning") and "GL Driver" not in m.text and errors.append(m.text))
        url = f"http://127.0.0.1:{server.server_port}/"
        page.goto(url); page.wait_for_timeout(4500)
        snap = lambda s: shots and page.screenshot(path=str(shots / f"{name}-{s}.png"))
        def search(n):
            page.fill("#search", n); page.dispatch_event("#search", "change"); page.wait_for_timeout(600)
        count = lambda: page.inner_text("#count")
        snap("timeline")
        assert count() == "74 architects", count()
        page.click("#zoomIn"); page.click("#zoomOut")
        page.click("[data-style=Brutalist]"); page.wait_for_timeout(300)
        n = int(count().split()[0]); assert 3 < n < 20 and page.locator(".block").count() == n, count(); snap("brutalist")
        page.click("[data-style=Brutalist]")
        search("japan"); assert count() == "12 architects", count(); snap("japan")
        search("Villa Savoye"); assert "Le Corbusier" in page.inner_text("#panel"), "a building finds its architect"
        assert page.url.endswith("#corbusier")
        if w > 860:
            page.locator(".block.on .work").first.hover(); page.wait_for_timeout(200)
            assert page.get_attribute("#cad", "data-snap") == "end"; snap("snap")
        page.click("#panel .close")
        page.click("#viewBtn"); page.wait_for_timeout(600); snap("covers")
        assert page.locator(".cover").count() == 60
        page.click("#more"); assert page.locator(".cover").count() == 74
        search("zzz"); assert page.locator("#empty").is_visible()
        search(""); page.locator(".cover").first.click(); page.wait_for_timeout(600)
        page.click(".onmap"); page.wait_for_timeout(600); page.click("#panel .close")
        page.click("#theme"); page.wait_for_timeout(600)
        flipped = page.evaluate("document.documentElement.dataset.theme")
        assert flipped != scheme
        page.reload(); page.wait_for_timeout(4500)
        assert page.evaluate("document.documentElement.dataset.theme") == flipped, "theme is remembered"
        snap("flipped"); page.click("#theme")
        for theme in ["", "blueprint"]:
            page.click("[popovertarget=posterMenu]")
            with page.expect_download() as d: page.click(f"[data-poster='{theme}']")
            if shots: d.value.save_as(shots / f"{name}-poster{theme}.png")
        page.click("#aboutBtn"); page.wait_for_timeout(1500); snap("about")
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth") <= w
    browser.close()
server.shutdown()
print("ok")
