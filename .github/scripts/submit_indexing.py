"""Notify IndexNow of sitemap URLs after a successful deployment."""

import os
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

import requests

SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"


def main() -> None:
    key = os.environ.get("INDEXNOW_KEY", "")
    if not key:
        print("INDEXNOW_KEY is not set; skipping IndexNow.")
        return

    site_url = os.environ["SITE_URL"].rstrip("/")
    host = urlparse(site_url).netloc
    response = requests.get(os.environ["SITEMAP_URL"], timeout=30)
    response.raise_for_status()
    root = ET.fromstring(response.content)
    urls = [element.text.strip() for element in root.findall(f"{{{SITEMAP_NS}}}url/{{{SITEMAP_NS}}}loc") if element.text]
    if any(urlparse(url).netloc != host for url in urls):
        raise ValueError("Sitemap contains URLs outside the configured host")

    # Send all sitemap URLs: the sitemap intentionally omits unreliable lastmod dates.
    for offset in range(0, len(urls), 10000):
        batch = urls[offset:offset + 10000]
        result = requests.post(
            os.environ["INDEXNOW_API_URL"],
            json={"host": host, "key": key, "keyLocation": f"{site_url}/{key}.txt", "urlList": batch},
            timeout=30,
        )
        result.raise_for_status()
        print(f"IndexNow accepted {len(batch)} URLs (HTTP {result.status_code}).")


if __name__ == "__main__":
    main()
