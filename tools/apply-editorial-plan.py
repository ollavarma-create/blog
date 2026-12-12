#!/usr/bin/env python3
"""Apply an explicit editorial plan to Hugo posts. Dry run by default."""
import argparse
import importlib.util
import json
from pathlib import Path
import re
import sys
import yaml

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("audit", ROOT / "tools/content-audit.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    plan = json.loads((ROOT / "tools/editorial-plan.json").read_text())
    entries = plan["entries"]
    changes = []
    errors = []
    used = set()
    for lang in ("fi", "en"):
        for path in sorted((ROOT / "content" / lang / "posts").rglob("*.md")):
            if path.name == "_index.md":
                continue
            slug = path.parent.name if path.name == "index.md" else path.stem
            entry = entries.get(slug)
            if entry is None:
                errors.append(f"Unmapped: {path.relative_to(ROOT)}")
                continue
            used.add(slug)
            raw = path.read_bytes()
            # Preserve the Markdown body and original newline convention.
            m = re.match(rb"^(?:\xef\xbb\xbf)?---\r?\n(.*?)\r?\n---(?:\r?\n|$)", raw, re.S)
            if not m:
                errors.append(f"Unsupported non-YAML front matter: {path.relative_to(ROOT)}")
                continue
            meta = yaml.safe_load(m.group(1).decode("utf-8"))
            if not isinstance(meta, dict):
                errors.append(f"Invalid front matter: {path.relative_to(ROOT)}")
                continue
            if set(entry["categories"]) - audit.CATEGORIES or entry["contentType"] not in audit.TYPES:
                errors.append(f"Invalid plan entry: {slug}")
                continue
            old = meta.get("categories", []) or []
            tags = meta.get("tags", []) or []
            if not isinstance(old, list) or not isinstance(tags, list):
                errors.append(f"Unexpected taxonomy format: {path.relative_to(ROOT)}")
                continue
            if any(not isinstance(x, str) for x in old + tags):
                errors.append(f"Non-string taxonomy value: {path.relative_to(ROOT)}")
                continue
            for tag in old:
                if tag not in audit.CATEGORIES and tag.casefold() not in {t.casefold() for t in tags}:
                    tags.append(tag)
            meta["tags"] = tags
            meta["categories"] = entry["categories"]
            meta["contentType"] = entry["contentType"]
            meta["featured"] = slug in plan["featured"][lang]
            # Do not change any existing editorial status.
            meta.setdefault("status", "active")
            newline = b"\r\n" if b"\r\n" in m.group(0) else b"\n"
            encoded = yaml.safe_dump(meta, allow_unicode=True, sort_keys=False, width=1000).encode().replace(b"\n", newline)
            prefix = b"\xef\xbb\xbf" if raw.startswith(b"\xef\xbb\xbf") else b""
            updated = prefix + b"---" + newline + encoded + b"---" + newline + raw[m.end():]
            if updated != raw:
                changes.append((path, updated))
            print(f"{lang}: {slug}: {', '.join(entry['categories'])} / {entry['contentType']}" + (" / featured" if meta["featured"] else ""))
    for slug in sorted(set(entries) - used):
        errors.append(f"Unused plan entry: {slug}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        print("No files written.", file=sys.stderr)
        return 1
    print(f"{len(changes)} files would change." if not args.apply else f"Applying {len(changes)} file changes.")
    if args.apply:
        for path, data in changes:
            path.write_bytes(data)
    return 0

if __name__ == "__main__":
    sys.exit(main())
