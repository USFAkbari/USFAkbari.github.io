# usfakbari.github.io

Personal site of Yousef Akbari. Plain HTML, CSS and JavaScript with no build step.

- `site/` is the published folder.
- `apps-script/` receives the contact form (see its README).

```bash
node --test
python3 -m http.server -d site
```

A push to `main` runs the tests and publishes `site/` to GitHub Pages.
The same workflow also runs every day at 05:30 UTC to refresh the Updates feed.

## Updates feed

`site/data/updates.json` is what the home page ("Recent updates") and the Updates
page show. `scripts/update-feed.mjs` rebuilds it from three sources and merges by id,
so nothing is added twice and the history is kept:

- **GitHub**: public activity of `USFAkbari` (new repositories, releases, pushes grouped
  per repository per day). Pushes to this site's own repository are left out.
- **Resume**: `site/data/resume.json`, synced from the resume repository. A new current
  job and each CV update become an entry.
- **Manual**: anything you add by hand, for example a LinkedIn announcement:

```json
{ "id": "manual-2027-01-award", "date": "2027-01-15", "source": "manual", "text": "Won ...", "link": { "label": "LinkedIn post", "url": "https://www.linkedin.com/..." } }
```

To hide an entry, add `"hidden": true` to it (deleting it would let the script add it back).
Dates are `YYYY-MM-DD`; add `"precision": "month"` to show only the month.

```bash
node scripts/update-feed.mjs            # fetch GitHub activity and merge
node scripts/update-feed.mjs --offline  # resume changes only
```
The previous al-folio site is tagged `v1.0.0`.
