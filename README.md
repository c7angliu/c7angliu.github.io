# Chang Liu · Personal homepage

A responsive English academic homepage prepared for GitHub Pages. It uses HTML, CSS, and a small optional JavaScript file. No dependencies, build tools, or API keys are required.

## Files

- `index.html`: biography, publications, and contact information.
- `styles.css`: typography, responsive layout, keyboard focus styles, reduced-motion support, and print styles.
- `script.js`: current-section navigation highlighting.
- `assets/portrait.jpg`: optimized profile photo.
- `.nojekyll`: serve static files directly on GitHub Pages.

## Publish on GitHub Pages

1. Sign in as **`c7angliu`**.
2. Create a public repository named **`c7angliu.github.io`**. If it already exists, review its contents before making changes.
3. Upload the contents of this directory to the repository root, preserving the `assets` directory. Do not add an outer `homepage` folder or upload the ZIP archive itself.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save.
5. Wait for the `pages build and deployment` workflow to finish. Once published, the site will be available at `https://c7angliu.github.io/`.

Once published, the direct profile photo URL will be:

```text
https://c7angliu.github.io/assets/portrait.jpg
```

Official GitHub instructions: <https://docs.github.com/en/pages/quickstart>

## Preview locally

From this directory, run:

```text
python -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/>. You can also open `index.html` directly; the site does not require a server.

## Updating the site

Edit the text and links in `index.html`, or replace the photo under `assets/`, then commit the changes. GitHub Pages republishes after changes are pushed to the configured branch.

The page contains only a biography, selected publications, and contact information.
