# Michael Mulinge Kitivi — Executive Portfolio v2.3.1

A custom, responsive, photographic portfolio for **https://michaelmulinge.co.ke**. This independent portfolio uses a UN-inspired blue/navy visual system without using the UN emblem or presenting itself as an official UN site.

## What is included

- 11 hand-built static pages covering profile, leadership, career, fieldwork, Umoja innovation, peacekeeper welfare, engagements, insights, publications and contact.
- A redesigned photographic identity: real portrait-led header/footer, layered photo hero on each interior page, a 3D home hero and a photo-led editorial strip. The logo, contact block and hero compositions use real photographs rather than MK monogram medallions.
- A 3D-inspired animated globe, layered photo parallax, pointer-responsive perspective effects, scroll reveals, image zoom lightboxes, animated cards and an accessible mobile navigation.
- Responsive layouts with fluid type and breakpoints down to 280px, landscape phone support, reduced-motion support, keyboard navigation and image alt text.
- One unique award-presentation photograph supplied by the site owner, stored locally and reused in relevant portfolio contexts/fallbacks. The five page-folder copies are the same original file, not separate event photographs.
- 30 curated image references from UN, Umoja and Member State publications, with source and credit metadata on each gallery item. Gallery images are progressively loaded from publisher-hosted sources and retain a local owner-supplied photo fallback.
- Source cards and links to the institutional material used for the profile.
- Static deployment for HostAfrica/cPanel. No PHP, database, API key or server runtime is required.

## Run locally

Requirements: Node.js 20.9+ and npm 10+.

```bash
npm ci
npm run dev
```

Open <http://localhost:4173>.

## Production build

```bash
npm run build
npm run check
```

The build writes the complete static site to `dist/` and checks the 11 page files, internal routes, image references, photo gallery manifest, responsive breakpoints, accessibility fallback rules, canonical domain, sitemap and robots file.

## Photography: important distinction

The owner-supplied award-presentation photo is bundled locally. Other curated photographs are currently referenced from the original publisher-hosted URLs (UN DOS, Umoja, Rwanda National Police, Rwanda Ministry of Defence, and Kigali Today) and include source links/credits. This keeps the package light and preserves publisher attribution, but means those external images require the original publisher to remain online and permit embedding.

To bundle publisher-hosted images locally from a machine with internet access, run:

```bash
npm run photos:download
npm run build
npm run check
```

The downloader only accepts image responses, caps each file at 20 MB, keeps source URLs in the caption metadata, and leaves any image at its original hosted URL if download is blocked or denied. It has no third-party dependencies. Please obtain any necessary reuse permission before public redistribution; attribution is not a substitute for a licence.

### Add your own photographs

Place files in one or more of these folders:

```text
public/photos/home/
public/photos/profile/
public/photos/leadership/
public/photos/career/
public/photos/fieldwork/
public/photos/innovation/
public/photos/welfare/
public/photos/engagements/
public/photos/insights/
public/photos/publications/
public/photos/contact/
```

Supported extensions: JPG, JPEG, PNG, WEBP, AVIF and GIF. Then run `npm run build && npm run check`. Captions and alt text can be set in `public/photos/captions.json`.

Example:

```json
{
  "engagements": {
    "rwanda-visit-2024.webp": {
      "caption": "UN delegation visit to Rwanda Air Force Headquarters · May 2024",
      "alt": "Group photograph of the UN delegation and Rwanda Air Force representatives",
      "credit": "Photograph supplied by the portfolio owner"
    }
  }
}
```

The currently supplied upload available in the project is the award presentation photograph. A second group photograph was not available as a distinct file in the project workspace; upload it separately to add it as another local portfolio image.

## Deploy to HostAfrica / cPanel

1. Run the production build.
2. Upload the **contents** of `dist/` to `public_html/`.
3. Preserve all subfolders (`assets/`, `photos/`, and each page folder).
4. Point the domain to the hosting account and enable a valid SSL certificate.
5. Test `https://michaelmulinge.co.ke/`, each navigation page, image galleries and `https://michaelmulinge.co.ke/sitemap.xml`.

## GitHub

The intended remote is:

```text
https://github.com/dmunywoki-dev/Michaelportfolio.git
```

The GitHub publishing steps are in `GITHUB-PUBLISH.md`. The project source includes no credentials or deployment secrets.

## Public-source and profile accuracy notes

- The DOS directory is the public role/portrait reference: <https://operationalsupport.un.org/en/office-supply-chain-management>.
- UCSD mandate overview: <https://operationalsupport.un.org/en/uniformed-capabilities-overview>.
- Umoja UCM expansion (13 August 2019): <https://umoja.un.org/en/news/ue2-uniformed-capabilities-management-continues-expand-scope>.
- Uniformed personnel modules (17 February 2021): <https://umoja.un.org/en/news/new-era-management-uniformed-personnel>.
- Rwanda Air Force Headquarters visit (13 May 2024): <https://www.mod.gov.rw/docs-media/news-detail/united-nations-delegation-visit-rwanda-air-force-headquarters>.
- Rwanda National Police Quadrennial Survey meeting (15 September 2025): <https://police.gov.rw/media/news-detail/news/rwanda-national-police-hosts-un-quadrennial-survey-meeting-on-peacekeeping-operations-1/>.
- Sri Lanka Ministry of Defence report (23 April 2026): <https://www.defence.lk/Article/view_article/29062>.
- UN PTSD support training report (28 January 2026): <https://operationalsupport.un.org/en/news/landmark-training-ptsd-support-peacekeepers>.
- Instagram post supplied by the site owner: <https://www.instagram.com/p/DOqwRenjLmn/>. The page's caption/media could not be independently retrieved, so the site links the post without making claims about its contents.
- The supplied Austrian RIS URL points to an anti-bot CAPTCHA. It is noted as an inaccessible source and is not used for substantive claims. An accessible Austrian Federal Chancellery Austria–UNIFIL amendment is linked separately in the source library.

Appointment dates, degrees, awards and private contact information are not invented. Have Michael or an authorised representative approve the wording, images and any additional personal details before publication.

A portable Git history bundle (`Michaelportfolio-v2.3.1.bundle`) is provided alongside the source ZIP. It can be cloned locally and pushed to the configured GitHub remote; see `GITHUB-PUBLISH.md`. The publishing environment used to prepare this release could not resolve `github.com`, so the remote push remains to be completed from a network-connected machine.
# Michaelportfolio
# michaelportf
# michaelportf
