# Add photographs to Michael Mulinge Kitivi's portfolio

Each of the 11 pages has an independent image gallery. Put approved photographs into the folder for the relevant page:

- `public/photos/home/`
- `public/photos/profile/`
- `public/photos/leadership/`
- `public/photos/career/`
- `public/photos/fieldwork/`
- `public/photos/innovation/`
- `public/photos/welfare/`
- `public/photos/engagements/`
- `public/photos/insights/`
- `public/photos/publications/`
- `public/photos/contact/`

Supported: JPG, JPEG, PNG, WEBP, AVIF and GIF. Use descriptive filenames and resize large images to around 2000 pixels on the long edge for performance.

Add captions in `public/photos/captions.json`:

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

Then run:

```bash
npm run build
npm run check
```

Upload the contents of `dist/` to `public_html/`.

## Bundle publisher-hosted images locally

The delivered project contains one unique locally bundled owner-supplied award photograph (copied into relevant gallery folders) and 30 image references from official UN / Member State reporting. The publisher-hosted images are linked with source/credit metadata. The build environment could not download those remote binaries, so they are not all embedded in the ZIP. On a computer with internet access, run:

```bash
npm run photos:download
npm run build
npm run check
```

The downloader will only save verified image responses, keep caption/credit/source information and leave any blocked image referenced remotely. Please confirm reuse permissions before public redistribution.

The locally bundled award-presentation photograph came from the portfolio owner. The earlier group photograph was not available as a separate unique file in the working project; upload it separately to include it as another local image.
