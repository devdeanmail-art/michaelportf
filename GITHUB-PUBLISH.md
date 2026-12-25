# Publish Michaelportfolio to GitHub

Repository: <https://github.com/dmunywoki-dev/Michaelportfolio>

The project was initialised and committed locally on branch `main`. The build environment could not resolve `github.com`, so the push did not complete here. The source ZIP intentionally excludes the `.git` directory; after extracting it on your computer, run:

```bash
git init -b main
git add .
git commit -m "Build Michael Mulinge Kitivi executive portfolio"
git remote add origin https://github.com/dmunywoki-dev/Michaelportfolio.git
git push -u origin main
```

If `origin` already exists, update it instead:

```bash
git remote set-url origin https://github.com/dmunywoki-dev/Michaelportfolio.git
git push -u origin main
```

Authenticate with Git Credential Manager, GitHub CLI (`gh auth login`) or SSH before pushing. Do not put an access token in the remote URL or commit credentials.

If the GitHub repository already contains a README or other commits, fetch and inspect the remote before pushing; do not force-push over existing work. A normal push may require reconciling the initial commit histories first.

For HostAfrica, run `npm ci && npm run build && npm run check`, then upload the contents of `dist/` to `public_html/`.

## Alternative: push using the supplied Git bundle

The downloadable `Michaelportfolio-v2.3.1.bundle` contains the complete local Git history and the `main` branch. On a computer with GitHub network access and credentials:

```bash
git clone /path/to/Michaelportfolio-v2.3.1.bundle Michaelportfolio
cd Michaelportfolio
git remote set-url origin https://github.com/dmunywoki-dev/Michaelportfolio.git
git push -u origin main
```

If the destination repository already has commits that are not in this bundle, inspect and reconcile the histories before pushing; do not force-push.
