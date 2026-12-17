#!/usr/bin/env python3
"""Read-only aggregation of an Apache combined log; no raw source IPs are printed.

Usage: python3 tools/hiltsu-2013/aggregate-log.py /path/to/access_log.processed
The original private log is required. This is a fresh reference implementation,
not the original AWK pipeline, and has not been run on the private source here.
"""
import argparse
import collections
import json
import re
from urllib.parse import urlsplit

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("log")
args = parser.parse_args()
line_re = re.compile(r'^([\S]+) \S+ \S+ \[([^\]]+)\] "([^"]*)" (\d{3}) (\d+|-)')
targets = {
    "/images/stories/newsINSo.php": "newsINSo.php",
    "/images/stories/sslgBF4.php": "sslgBF4.php",
}
daily = collections.Counter()
profiles = collections.Counter()
ips = collections.defaultdict(set)
global_554 = collections.Counter()
lines = skipped = jce_ua = 0
with open(args.log, encoding="utf-8", errors="replace") as stream:
    for line in stream:
        lines += 1
        if "BOT/0.1 (BOT for JCE)" in line:
            jce_ua += 1
        match = line_re.match(line)
        if not match:
            skipped += 1
            continue
        ip, stamp, request, status, size = match.groups()
        date = stamp.split(":", 1)[0]
        if date.endswith("/Dec/2013"):
            daily[date] += 1
        fields = request.split()
        if len(fields) != 3:
            continue
        method, raw, _ = fields
        # Match the same path normalisation as the original AWK summaries.
        path = re.sub(r"/+", "/", raw.split("?", 1)[0])
        if method.upper() == "POST" and status == "200" and size == "554":
            global_554[path] += 1
        if path not in targets:
            continue
        endpoint = targets[path]
        ips[endpoint].add(ip)
        profiles[(endpoint, method.upper(), int(status), size)] += 1
a, b = (ips[name] for name in targets.values())
result = {
    "lines": lines,
    "unparsed_lines": skipped,
    "jce_ua_lines": jce_ua,
    "daily_dec_2013": dict(sorted(daily.items())),
    "profiles": [
        {"endpoint": p, "method": m, "status": s, "bytes": z, "count": n}
        for (p, m, s, z), n in sorted(profiles.items())
    ],
    "overlap": {"news": len(a), "ssl": len(b), "both": len(a & b), "union": len(a | b)},
    "post_200_554_paths": dict(global_554),
}
print(json.dumps(result, indent=2, ensure_ascii=False))
