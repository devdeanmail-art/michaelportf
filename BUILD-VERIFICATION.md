# Build verification — Michael Mulinge Kitivi Portfolio 2.3.1

Production domain: <https://michaelmulinge.co.ke>

Build strategy: dependency-free Node.js static-site generator with responsive HTML, CSS and JavaScript output. The package has no third-party npm runtime dependencies.

Verified environment: Node.js 22.16.0 / npm 10.9.2.

Commands executed successfully:

```bash
npm ci
npm run build
npm run check
```

Results:

- Clean `npm ci`: passed (zero package vulnerabilities reported).
- `npm run build`: passed; generated all 11 routes into `dist/`.
- `npm run check`: passed; checked canonical URLs, route links, local assets, image hero panels, 35 gallery entries, alt text, captions, source links, responsive breakpoints down to 280px, reduced-motion rules, sitemap and robots.txt.
- JavaScript syntax checks: passed for the site interaction script, builder, downloader and page modules.
- Local HTTP smoke test: all 11 routes plus `/photos/gallery.json`, `/sitemap.xml`, `/robots.txt` and the v2.3 stylesheet returned HTTP 200 from the local preview server.

## Photo inventory and limitations

- One unique award-presentation photograph supplied by the portfolio owner is stored locally in WebP format and reused across five relevant page contexts / fallbacks; those copies are the same original photograph, not distinct event images.
- Thirty curated images from UN DOS, Umoja, Rwanda National Police, Rwanda Ministry of Defence, Kigali Today and UN Peacekeeping are referenced from the original publisher-hosted URLs, with captions, credits and links to their source pages.
- The build container could not resolve external publisher domains, so it could not download and embed those 30 publisher-hosted image binaries in this build. The project includes `npm run photos:download` to download verified image responses into `public/photos/` on a computer with internet access; run `npm run build && npm run check` afterwards.
- The group photograph visible earlier in the conversation was not available as a second distinct mounted file. Upload it separately to bundle it as an owner-supplied image.
- The Instagram post was linked without a descriptive claim because its content was not independently retrievable. The Austrian RIS PDF endpoint presented a CAPTCHA and was not used as evidence.

## GitHub

The source was committed locally on branch `main`. An authenticated push to `https://github.com/dmunywoki-dev/Michaelportfolio.git` was attempted, but this environment could not resolve `github.com` (`Could not resolve host: github.com`). The remote repository was therefore not updated from this environment. Use the included `GITHUB-PUBLISH.md` from a machine with GitHub network access and credentials.

## Deployment

Upload the **contents** of `dist/` to the domain's `public_html/` directory. The build includes the static HTML pages, assets, galleries, sitemap, robots file and Apache `.htaccess`.
