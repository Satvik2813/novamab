"""Check the finished static site. Usage: python scripts/check-seo.py [build directory]"""
import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

root = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = [el.text for el in ElementTree.parse(root / "sitemap.xml").findall("s:url/s:loc", ns)]
origin = urlsplit(urls[0])
site = f"{origin.scheme}://{origin.netloc}"
assert origin.scheme == "https" and len(set(urls)) == len(urls)
assert f"Sitemap: {site}/sitemap.xml" in (root / "robots.txt").read_text()
assert (root / "robots.txt").read_text().startswith("User-agent: *\nAllow: /")


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.tags = []
        self.graphs = []
        self.title = ""
        self.capture = ""
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        self.tags.append((tag, attr))
        if tag == "title" or (tag == "script" and attr.get("type") == "application/ld+json"):
            self.capture = tag

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = ""

    def handle_data(self, data):
        if self.capture == "script":
            self.graphs.append(json.loads(data))
        elif self.capture == "title":
            self.title += data

    def select(self, tag):
        return [attrs for t, attrs in self.tags if t == tag]

    def meta(self, key):
        return [a["content"] for a in self.select("meta") if key in (a.get("property"), a.get("name"))]


pages = {}
for file in root.rglob("*.html"):
    rel = file.relative_to(root).as_posix()
    slug = "/" + rel.removesuffix("index.html").rstrip("/") if file.name == "index.html" else "/" + rel
    pages[slug] = Page(file)

assert sorted(urls) == sorted(site + slug for slug in pages if slug != "/404.html")
assert any("noindex" in s for s in pages["/404.html"].meta("robots"))
assert len({p.title for p in pages.values()}) == len(pages)
assert len({tuple(p.meta("description")) for p in pages.values()}) == len(pages)

for slug, page in pages.items():
    ids = [a["id"] for _, a in page.tags if "id" in a]
    assert len(ids) == len(set(ids)), (slug, "duplicate IDs")
    headings = [int(tag[1]) for tag, _ in page.tags if tag in ("h1","h2","h3","h4","h5","h6")]
    assert headings.count(1) == 1 and headings[0] == 1, slug
    assert all(b <= a + 1 for a, b in zip(headings, headings[1:])), slug
    refs = [a["href"] for a in page.select("a") + page.select("link") if "href" in a]
    for tag, a in page.tags:
        if tag == "img":
            assert "alt" in a and int(a["width"]) > 0 and int(a["height"]) > 0, (slug, a)
        if tag in ("img","script","source") and "src" in a:
            refs.append(a["src"])
        if "srcset" in a:
            refs.extend(src.strip().split()[0] for src in a["srcset"].split(","))

    if slug != "/404.html":
        url = site + slug
        assert [a["href"] for a in page.select("link") if a.get("rel") == "canonical"] == [url]
        assert page.meta("og:url") == [url] and page.meta("og:title") == [page.title]
        assert page.meta("twitter:title") == [page.title] and page.meta("twitter:card") == ["summary_large_image"]
        assert page.meta("description") == page.meta("og:description") == page.meta("twitter:description")
        assert page.meta("og:image") == page.meta("twitter:image")
        refs += page.meta("og:image")
        graph = page.graphs[0]
        assert graph["@context"] == "https://schema.org"
        nodes = {n["@id"]: n for n in graph["@graph"]}
        assert nodes[url + "#webpage"]["url"] == url and nodes[site + "/#organization"]["legalName"]
        if slug != "/":
            items = nodes[url + "#breadcrumb"]["itemListElement"]
            assert [i["item"] for i in items] == [site + "/", url]
        if slug == "/leadership":
            people = [n for n in nodes.values() if n["@type"] == "Person"]
            assert [p["name"] for p in people] == [a["alt"] for a in page.select("img") if a.get("alt")]
            assert all(p["url"].split("#")[-1] in ids for p in people)
        if slug in ("/contact", "/company"):
            assert nodes[url + "#webpage"]["@type"] == {"/contact":"ContactPage","/company":"AboutPage"}[slug]

    for ref in refs:
        target = urlsplit(urljoin(site + slug, ref))
        if target.netloc != origin.netloc or target.scheme not in ("http", "https"):
            continue
        dest = unquote(target.path)
        if dest in pages:
            if target.fragment:
                assert any(a.get("id") == unquote(target.fragment) for _, a in pages[dest].tags), (slug, ref)
        else:
            assert (root / dest.lstrip("/")).is_file(), (slug, ref)

print(f"Passed: {len(urls)} sitemap pages, error page, HTML metadata, schema, image attributes, internal URLs and fragments.")
