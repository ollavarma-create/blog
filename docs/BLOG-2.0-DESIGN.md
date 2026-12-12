# Blog 2.0 — phase 1
Existing Hugo theme and multilingual URLs remain unchanged.

## Editorial archive
Set `status: archived` in a post's front matter to remove it from the home and posts lists. Its original URL remains public and the archive lists it. Missing status defaults to active. Archiving is not deletion or a privacy mechanism. Existing posts are not modified.

The archive groups posts by publication year, separately for each language. Drafts are excluded from normal production builds. Use `hugo server -D` for local draft preview.

## Acceptance checks
- Run `hugo --minify` with the production Hugo version.
- Check /blog/fi/archive/ and /blog/en/archive/ and language switching.
- Check that existing article URLs remain unchanged.
- Temporarily mark a test article archived: it remains in the archive and accessible directly but disappears from home and posts.
- Confirm draft posts are absent from production.
- Check mobile navigation and RSS.

## Subsequent phases
Search (Pagefind), featured posts, categories, localized content types, editorial review dates, RSS and related-post archive filtering, accessibility and metadata validation. No article should be deleted solely as part of this migration.

## Phase 2 — editorial presentation
The archive uses compact responsive rows. Archived articles are excluded from related-post recommendations. RSS, taxonomy listings and chronological previous/next navigation still need explicit review.

Optional post metadata (YAML):

```yaml
featured: true
contentType: experimental-research
status: active
```

Supported content types: experimental-research, technical-documentation, case-study, literature-review, concept-design, essay, personal-reflection, tutorial, opinion. Labels are localized in the two i18n files. Existing articles are not automatically classified. The home page displays up to three featured active posts, newest first; they also remain in the chronological list. The featured section is hidden if no articles are selected.

Check the archive on desktop and mobile, temporarily set featured and contentType on an existing post, verify both languages, then remove temporary metadata if desired. Build and browser verification are required before merging.

## Phase 3 — local search
The existing stylesheet ended with two missing closing braces; these are repaired. Search uses Hugo-generated JSON embedded in the dedicated language-specific search page, with browser-side substring matching across titles, tags and plain article text. No external service, package manager or indexing step is needed. Archived posts are included and labelled. The index is downloaded only on the search page. This is intentionally a small-site alternative to Pagefind; reconsider Pagefind if search payload or latency becomes excessive. Test search in both languages, with Finnish accented characters, multiple terms, no results and archived posts. Verify mobile navigation and CSS in light and dark mode.

## Phase 4 — topics
Five stable category keys: engineering, research, human-ai, society, history. Assign one or more in front matter under categories (YAML list). The localized topics page groups active articles and lists unclassified articles separately. Existing categories and posts are not migrated yet. Search snippets decode HTML entities. CSS URL version changed to invalidate stale browser caches. Test category membership, unclassified articles and both languages before deployment.

## Phase 5 — theme and metadata audit
Theme selector supports system, light and dark. Preference is saved in browser localStorage; without JavaScript the OS preference applies. Test both forced schemes against an opposite OS preference, reload, language switch, and keyboard navigation.

The read-only tools/content-audit.py requires Python 3.11+ and PyYAML. Run in a virtual environment:

```sh
python3 -m venv .venv-audit
. .venv-audit/bin/activate
python -m pip install PyYAML
python tools/content-audit.py
python tools/content-audit.py --json
```

Use --strict only after classification. This tool validates editorial metadata, not URLs, images, research claims or full translation equivalence. Supported status values at this stage are active and archived. No posts are changed by the audit.
