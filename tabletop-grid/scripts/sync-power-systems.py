"""Vendor the exact public build selected by the reference page, including lazy labs.

Run manually with: python scripts/sync-power-systems.py
No browser session, cookies, credentials, or backend data are copied.
"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
import json
import re

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://pinpuzhiwai.com/labs/power-systems/"
PUBLIC = ROOT / "public" / "replica"
REFERENCE = ROOT / "reference" / "power-systems"
EXTENSIONS = {".js", ".css", ".woff", ".woff2", ".ttf"}
SLUGS = ("balance", "pf", "pu", "ybus", "drop", "nr", "n1", "uhv", "freq", "ed", "sc", "seq", "eac", "pv")


def download(url):
    with urlopen(Request(url, headers={"User-Agent": "PowerSystemsLocalReplica/1.0"}), timeout=60) as response:
        return response.read()


def references(text, parent):
    candidates = re.findall(r'''["'`]((?:\./|\.\./)[^"'`\s<>]+)["'`]''', text)
    candidates += re.findall(r'''url\(\s*["']?([^\s)'";]+)''', text)
    for candidate in candidates:
        url = urljoin(parent, candidate)
        parsed = urlparse(url)
        if url.startswith(ORIGIN + "assets/") and Path(parsed.path).suffix in EXTENSIONS:
            yield url


def main():
    PUBLIC.mkdir(parents=True, exist_ok=True)
    REFERENCE.mkdir(parents=True, exist_ok=True)
    html = download(ORIGIN).decode("utf-8")
    (REFERENCE / "index.original.html").write_text(html, encoding="utf-8")
    pending = {urljoin(ORIGIN, value) for value in re.findall(r'''(?:src|href)=["'](\./assets/[^"']+)["']''', html)}
    files = {}
    while pending:
        batch = sorted(pending - files.keys())
        if not batch:
            break
        pending.clear()
        with ThreadPoolExecutor(max_workers=8) as executor:
            bodies = list(executor.map(download, batch))
        for url, body in zip(batch, bodies):
            relative = url.removeprefix(ORIGIN)
            destination = PUBLIC / relative
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(body)
            files[url] = {"path": relative, "bytes": len(body), "sha256": sha256(body).hexdigest()}
            if destination.suffix in {".js", ".css"}:
                pending.update(references(body.decode("utf-8"), url))
        print(f"Captured {len(files)} assets; discovered {len(pending - files.keys())} dependencies", flush=True)
    manifest = {
        "source": ORIGIN,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "entry_sha256": sha256(html.encode()).hexdigest(),
        "files": [dict(source=url, **record) for url, record in sorted(files.items())],
    }
    credits_url = ORIGIN + "licenses/LICENSES.txt"
    credits = download(credits_url)
    credits_path = ROOT / "public" / "licenses" / "LICENSES.txt"
    credits_path.parent.mkdir(parents=True, exist_ok=True)
    credits_path.write_bytes(credits)
    manifest["documents"] = [{"source": credits_url, "public_path": "licenses/LICENSES.txt", "bytes": len(credits), "sha256": sha256(credits).hexdigest()}]
    (REFERENCE / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    # Preserve the existing React implementation under its own entry point.
    legacy = ROOT / "legacy.html"
    if not legacy.exists():
        legacy.write_bytes((ROOT / "index.html").read_bytes())
    # Refresh hashed bundle names while retaining the local login and mobile UI.
    entry_js = re.search(r'\./assets/(main-[\w-]+\.js)', html)
    entry_css = re.search(r'\./assets/(main-[\w-]+\.css)', html)
    if not entry_js or not entry_css:
        raise ValueError("Unexpected entry layout. Local login pages were preserved.")
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'name="grid-entry"' in template and "themes/auth-gate.js" in template
    for asset, ext in ((entry_js, "js"), (entry_css, "css")):
        template, count = re.subn(r"/replica/assets/main-[\w-]+\." + ext,
                                  "/replica/assets/" + asset[1], template)
        assert count == 1
    (ROOT / "index.html").write_text(template, encoding="utf-8")
    deep = template.replace('content="%BASE_URL%"', 'content="../../"')
    deep = deep.replace('"/replica/', '"../../replica/')
    for slug in SLUGS:
        entry = ROOT / "public" / "lab" / slug / "index.html"
        entry.parent.mkdir(parents=True, exist_ok=True)
        entry.write_text(deep, encoding="utf-8")
    print(f"Ready: {len(files)} assets, {sum(f['bytes'] for f in files.values()):,} bytes")


if __name__ == "__main__":
    main()
