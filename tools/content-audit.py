#!/usr/bin/env python3
"""Read-only editorial metadata audit. Requires Python 3.11+ and PyYAML."""
import argparse
import collections
import json
import pathlib
import sys
import tomllib

try:
    import yaml
except ImportError:
    sys.exit("Install PyYAML: python -m pip install PyYAML")

CATEGORIES = {"engineering", "research", "human-ai", "society", "history"}
TYPES = {"experimental-research", "technical-documentation", "case-study",
         "literature-review", "concept-design", "essay", "personal-reflection",
         "tutorial", "opinion"}
STATES = {"active", "archived"}

def metadata(path):
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    if not lines:
        raise ValueError("Empty file")
    if lines[0].strip() in {"---", "+++"}:
        delimiter = lines[0].strip()
        end = next((i for i in range(1, len(lines)) if lines[i].strip() == delimiter), None)
        if end is None:
            raise ValueError("Unclosed front matter")
        raw = "\n".join(lines[1:end])
        data = yaml.safe_load(raw) if delimiter == "---" else tomllib.loads(raw)
    elif lines[0].lstrip().startswith("{"):
        data, _ = json.JSONDecoder().raw_decode("\n".join(lines).lstrip())
    else:
        raise ValueError("Missing supported front matter")
    if not isinstance(data, dict):
        raise ValueError("Front matter must be a mapping")
    return {str(k).lower(): v for k, v in data.items()}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=pathlib.Path, default=pathlib.Path(__file__).resolve().parents[1])
    parser.add_argument("--strict", action="store_true", help="Fail on editorial warnings as well as errors")
    parser.add_argument("--json", action="store_true", help="Output machine-readable findings")
    args = parser.parse_args()
    findings, counts = [], collections.Counter()
    translations = collections.defaultdict(list)
    def report(path, severity, message):
        findings.append(dict(path=str(path.relative_to(args.root)), severity=severity, message=message))
    for lang in ("fi", "en"):
        folder = args.root / "content" / lang / "posts"
        if not folder.is_dir():
            report(folder, "error", "Missing posts directory")
            continue
        for path in sorted(folder.rglob("*.md")):
            if path.name == "_index.md":
                continue
            counts[lang] += 1
            try:
                m = metadata(path)
            except Exception as exc:
                report(path, "error", str(exc))
                continue
            for field in ("title", "date"):
                if not m.get(field):
                    report(path, "error", f"Missing {field}")
            cats = m.get("categories", [])
            if not isinstance(cats, list) or any(not isinstance(c, str) for c in cats):
                report(path, "error", "categories must be a list of strings")
            elif not cats:
                report(path, "warning", "Unclassified article")
            elif set(cats) - CATEGORIES:
                report(path, "warning", "Unknown categories: " + ", ".join(sorted(set(cats) - CATEGORIES)))
            kind = m.get("contenttype")
            if not kind:
                report(path, "warning", "Missing contentType")
            elif not isinstance(kind, str) or kind not in TYPES:
                report(path, "error", "Invalid contentType")
            status = m.get("status", "active")
            if not isinstance(status, str) or status not in STATES:
                report(path, "error", "Invalid status")
            for key in ("draft", "featured"):
                if key in m and not isinstance(m[key], bool):
                    report(path, "error", f"{key} must be a boolean")
            if status == "archived" and m.get("featured"):
                report(path, "warning", "Archived article marked featured")
            key = m.get("translationkey")
            if key:
                if isinstance(key, str):
                    translations[(lang, key)].append(path)
                else:
                    report(path, "error", "translationKey must be a string")
    for (lang, key), paths in translations.items():
        if len(paths) > 1:
            for path in paths:
                report(path, "error", f"Duplicate translationKey in {lang}: {key}")
    errors = sum(f["severity"] == "error" for f in findings)
    warnings = len(findings) - errors
    if args.json:
        print(json.dumps({"articles": dict(counts), "errors": errors, "warnings": warnings, "findings": findings}, ensure_ascii=False, indent=2))
    else:
        for f in findings:
            print(f"{f['severity'].upper():7} {f['path']}: {f['message']}")
        print(f"Articles: {dict(counts)}; errors: {errors}; warnings: {warnings}")
    return int(bool(errors or (args.strict and warnings)))

if __name__ == "__main__":
    sys.exit(main())
