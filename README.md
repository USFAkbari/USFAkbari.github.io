# usfakbari.github.io

Personal site of Yousef Akbari. Plain HTML, CSS and JavaScript with no build step.

- `site/` is the published folder.
- `apps-script/` receives the contact form (see its README).

```bash
node --test
python3 -m http.server -d site
```

A push to `main` runs the tests and publishes `site/` to GitHub Pages.
The previous al-folio site is tagged `v1.0.0`.
