# Hiltsu.fi 2013 incident — figure source data

The two Hugo leaf bundles are in `content/{fi,en}/posts/hiltsu-2013-cyberattack/`.
The aggregate values were transcribed from local analysis of the owner's private Apache log and the RIPEstat routing-history responses on 17 December 2026. They are not a copy of the raw evidence. The article distinguishes contemporaneous provider reports, measured log characteristics, and inferences.

- `aggregates.json`: all source values used to draw the figures, including cadence, status, overlap, audit, and selected routing records.
- `daily.csv`, `responses.csv`, `monitor.csv`, `routes.csv`: machine-readable subsets.
- `generate-figures.mjs`: dependency-free SVG renderer, run from any working directory using Node.js: `node tools/hiltsu-2013/generate-figures.mjs`.
- `aggregate-log.py`: read-only reference implementation for checking core log aggregates from the original private log. It has not been run here against the raw log; the local owner may compare its results with the published data. Do not commit the input or unreviewed output (e.g. other path names can contain private information).

The monitor table has 40 observed cycles, two containing one request and 38 containing two. Times are the log clock (UTC+1), rounded to the earlier member of each observed pair (at most two seconds apart). Daily 15 December traffic is partial. Response profile sizes are bytes recorded by the server, not recovered response bodies. The gap histogram covers only 44 positive intervals; one negative interval is excluded, and four other overlapping IPs did not receive 200 at both endpoints. BGP peers count route observations, not attackers. The route table is a selected sample, not the geographic distribution of 1,719 IPs.

No raw emails, individual source IPs, credentials, personal contact details or genetic sample identifiers are included. Network prefixes are published as public BGP routing evidence. Keep the original material offline and access-controlled.

The SVGs are self-contained; no JavaScript or remote assets are needed to display them. The generator is JavaScript rather than Python so the exact renderer used to produce them is available for reproducibility; the log-check tool is Python.
