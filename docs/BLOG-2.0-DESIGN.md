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
