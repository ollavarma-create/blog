#!/usr/bin/env python3
"""Archive or restore the six agreed editorial selections. Dry run by default."""
import argparse
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
POSTS = (
    "fi/posts/Kilpirauhasen-toiminta/index.md",
    "fi/posts/autokalkulaattori-gpt-paastojen-laskenta-suomalaisessa-autoilussa/index.md",
    "en/posts/water-kefir-the-ancient-probiotic-elixir-perfect-for-celebrations-and-everyday-wellness/index.md",
    "en/posts/Reimagining-Fashion-A-Critical-Review-of-AI-and-3D-Modeling-for-Sustainable-Development-and-Human-He/index.md",
    "en/posts/Leveraging-Large-Language-Models-for-Insurance-Comparison-in-Finland-Opportunities,-Challenges,-and-/index.md",
    "en/posts/summary-and-reflections-from-the-book-there-are-many-of-us-the-psychological-foundations-of-person/index.md",
)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="Write changes")
    parser.add_argument("--restore", action="store_true", help="Set status back to active")
    args = parser.parse_args()
    target = b"active" if args.restore else b"archived"
    changes = []
    errors = []
    for rel in POSTS:
        path = ROOT / "content" / rel
        try:
            raw = path.read_bytes()
            match = re.match(rb"^(?:\xef\xbb\xbf)?---\r?\n(.*?)\r?\n---(?:\r?\n|$)", raw, re.S)
            if not match:
                raise ValueError("Expected YAML front matter")
            header = match.group(1)
            statuses = list(re.finditer(rb"(?m)^status:[ \t]*(active|archived)[ \t]*(?=\r?$)", header))
            if len(statuses) != 1:
                raise ValueError("Expected exactly one plain active/archived status field")
            if not args.restore and not re.search(rb"(?m)^featured:[ \t]*false[ \t]*(?=\r?$)", header):
                raise ValueError("Expected featured: false before archiving")
            field = statuses[0]
            current = field.group(1)
            updated = raw[:match.start(1)+field.start(1)] + target + raw[match.start(1)+field.end(1):]
            print(f"{rel}: {current.decode()} -> {target.decode()}" + (" (unchanged)" if current == target else ""))
            if updated != raw:
                changes.append((path, updated))
        except (OSError, ValueError) as exc:
            errors.append(f"{rel}: {exc}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        print("Validation failed; no files written.", file=sys.stderr)
        return 1
    if args.apply:
        for path, data in changes:
            path.write_bytes(data)
        print(f"Updated {len(changes)} files.")
    else:
        print(f"Dry run: {len(changes)} files would change. Use --apply to write.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
