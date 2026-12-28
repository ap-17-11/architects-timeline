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
    for name, w, h, scheme in [("desk", 1280, 800, "dark"), ("phone", 390, 780, "light")]:
        page = browser.new_page(viewport={"width": w, "height": h}, color_scheme=scheme, accept_downloads=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errors.append(m.text))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.wait_for_timeout(4500)
        snap = lambda s: shots and page.screenshot(path=str(shots / f"{name}-{s}.png"))
        def search(n):
            page.fill("#search", n); page.dispatch_event("#search", "change"); page.wait_for_timeout(1600)
        snap("map")
        page.click("#modelBtn"); page.wait_for_timeout(2500); snap("model")
        page.click("#pathBtn"); search("Walter Gropius"); search("Junya Ishigami")
        assert "7 steps apart" in page.inner_text("#panel"), page.inner_text("#panel")
        snap("path")
        with page.expect_download() as d: page.click("#poster")
        if shots: d.value.save_as(shots / f"{name}-poster.png")
        page.click("#flatBtn"); page.click("#pathBtn"); search("Le Corbusier"); snap("person")
        page.click("#aboutBtn"); page.wait_for_timeout(800)
        assert page.locator("#figure svg").count() == 1
        snap("about")
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth") <= w
    browser.close()
server.shutdown()
print("ok")
