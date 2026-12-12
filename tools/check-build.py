#!/usr/bin/env python3
"""Verify generated Hugo pages and feeds. Run after hugo --minify."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import xml.etree.ElementTree as ET

class SearchIndex(HTMLParser):
    def __init__(self):
        super().__init__()
        self.inside = False
        self.parts = []
    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("id") == "search-data":
            self.inside = True
    def handle_endtag(self, tag):
        if tag == "script":
            self.inside = False
    def handle_data(self, data):
        if self.inside:
            self.parts.append(data)

def check(condition, message):
    if not condition:
        raise AssertionError(message)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--public", type=Path, default=Path("public"))
    args = parser.parse_args()
    for lang in ("fi", "en"):
        folder = args.public / lang
        for route in ("", "posts", "topics", "archive", "search", "about"):
            path = folder / route / "index.html"
            check(path.is_file() and path.stat().st_size > 0, f"Missing page: {path}")
        index = SearchIndex()
        index.feed((folder / "search/index.html").read_text(encoding="utf-8"))
        entries = json.loads("".join(index.parts))
        check(isinstance(entries, list) and bool(entries), f"Empty index: {lang}")
        urls = set()
        for item in entries:
            check(bool(item["title"]) and bool(item["url"]), "Missing search title or URL")
            check(isinstance(item["archived"], bool), "Invalid archive flag")
            check(item["url"] not in urls, "Duplicate search URL")
            urls.add(item["url"])
        archive = (folder / "archive/index.html").read_text(encoding="utf-8")
        for item in entries:
            check(item["url"] in archive, f"Missing archive link: {item['url']}")
        archived = [item["url"] for item in entries if item["archived"]]
        for route in ("", "posts"):
            feed = ET.parse(folder / route / "index.xml").getroot()
            check(feed.tag == "rss", "Invalid RSS root")
            links = [item.findtext("link") or "" for item in feed.findall("./channel/item")]
            check(bool(links), f"Empty feed: {lang}/{route}")
            for url in archived:
                check(not any(link.endswith(url) for link in links), f"Archived post in RSS: {url}")
            for page in [folder / route / "index.html", *(folder / route / "page").glob("*/index.html")]:
                html = page.read_text(encoding="utf-8")
                for url in archived:
                    check(url not in html, f"Archived post in active listing: {url}")
        topics = (folder / "topics/index.html").read_text(encoding="utf-8")
        for url in archived:
            check(url not in topics, f"Archived post in topics: {url}")
        print(f"{lang}: {len(entries)} indexed articles, {len(archived)} archived; checks passed")

if __name__ == "__main__":
    main()
