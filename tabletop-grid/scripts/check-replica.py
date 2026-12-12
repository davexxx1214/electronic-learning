"""Check captured bytes, import/font closure, deep links, and optional HTTP delivery."""
from hashlib import sha256
from pathlib import Path
from urllib.request import urlopen
from urllib.error import HTTPError
import argparse
import json
import re
import sys

from importlib.util import module_from_spec, spec_from_file_location

sys.dont_write_bytecode = True
spec = spec_from_file_location("sync_replica", Path(__file__).with_name("sync-power-systems.py"))
sync = module_from_spec(spec)
spec.loader.exec_module(sync)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", help="Also check a running dev or production server")
    args = parser.parse_args()
    manifest = json.loads((sync.REFERENCE / "manifest.json").read_text(encoding="utf-8"))
    sources = {item["source"] for item in manifest["files"]}
    http_paths = []
    for item in manifest["files"]:
        path = sync.PUBLIC / item["path"]
        body = path.read_bytes()
        assert len(body) == item["bytes"], f"Size mismatch: {path}"
        assert sha256(body).hexdigest() == item["sha256"], f"Digest mismatch: {path}"
        if path.suffix in {".js", ".css"}:
            missing = set(sync.references(body.decode("utf-8"), item["source"])) - sources
            assert not missing, f"Missing dependencies: {missing}"
        http_paths.append(("replica/" + item["path"], item["sha256"]))
    for item in manifest.get("documents", []):
        path = sync.ROOT / "public" / item["public_path"]
        assert sha256(path.read_bytes()).hexdigest() == item["sha256"]
        http_paths.append((item["public_path"], item["sha256"]))
    for slug in sync.SLUGS:
        relative = f"lab/{slug}/"
        path = sync.ROOT / "public" / relative / "index.html"
        text = path.read_text(encoding="utf-8")
        assert 'name="lab-root" content="../../"' in text
        assert 'name="grid-entry"' in text and 'themes/auth-gate.js' in text
        assert 'auth-config.js' not in text
        for value in re.findall(r'''(?:src|href)=["'](../../replica/[^"']+)''', text):
            assert (path.parent / value).is_file(), f"Missing deep-link asset: {value}"
        http_paths.append((relative, None))
    if args.url:
        for relative, digest in http_paths:
            try:
                response = urlopen(args.url.rstrip("/") + "/" + relative, timeout=10)
            except HTTPError as exc:
                if relative.endswith(".js") and exc.code == 401:
                    continue
                raise
            with response:
                body = response.read()
                assert response.status == 200
                assert not relative.endswith(".js"), f"Unauthenticated script access: {relative}"
                if digest:
                    assert sha256(body).hexdigest() == digest, f"Incorrect HTTP resource: {relative}"
                else:
                    assert b'lab-root' in body
        print(f"HTTP verified: {len(http_paths)} resources and deep links")
    print(f"Verified: {len(manifest['files'])} assets, all import/font dependencies, {len(sync.SLUGS)} deep links")


if __name__ == "__main__":
    main()
