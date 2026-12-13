# Kekstagram

<img src="docs/screenshot.jpg" width="100%" alt="Kekstagram photo gallery with upload and feed filters">

---

Kekstagram is an HTML Academy training project for the browser: browse a photo feed, read comments, and edit a picture before uploading it. Kept in my portfolio as an example of my early web development work.

[![CI](https://github.com/murpiano/_kekstagram/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_kekstagram/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational)](LICENSE)

[Demo](https://murpiano.github.io/_kekstagram/)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Browse photos in the original order, a random selection of 10, or by comment count.
- Open a photo with its likes and comments; load five comments at a time.
- Select a JPG or PNG, scale it from 25% to 100%, and apply five adjustable effects.
- Add up to five unique hashtags and a caption of up to 140 characters, then submit to the training server.

## How it works

### Learning background

This is the first of three projects I built at HTML Academy in 2024, written from February to April on the course [JavaScript. Professional web interface development](https://htmlacademy.ru/intensive/javascript). Mentor [Arthur Litovko](https://htmlacademy.ru/profile/id6927) reviewed the pull requests. HTML Academy supplied the markup, styles, and image assets; I implemented the JavaScript behavior.

The reviewed original is preserved in [htmlacademy-javascript/2483435-kekstagram-31](https://github.com/htmlacademy-javascript/2483435-kekstagram-31). This portfolio copy includes small maintenance fixes. The demo builds from this repository's current `master` branch.

### Gallery and editor

Plain JavaScript modules handle the gallery, filters, comments, and upload form. Vite builds the site; Pristine validates form fields and noUiSlider controls effect intensity. Filters work on copies of the photo list with a 500 ms debounce.

Photos and uploads use the HTML Academy API. If loading fails or takes longer than 10 seconds, the gallery shows 25 bundled sample photos with explicitly synthetic likes and comments. A notice identifies this fallback. Upload failures keep the editor open for another attempt; they never report a successful upload.

## Install

### For users

[Demo](https://murpiano.github.io/_kekstagram/)

Open a photo to read its comments, or choose **Загрузить** to try the editor. The interface is in Russian. No account or installation is required.

### For developers

The original toolchain declares Node.js 18 and npm 9. Lint and production build are also checked locally with Node.js 24.

```bash
git clone https://github.com/murpiano/_kekstagram.git
cd _kekstagram
npm ci
npm start
```

Open `http://localhost:3000`. To build and preview:

```bash
npm run build
npm run preview
```

The production output is `build/`.

## Testing

```bash
npm run lint
npm run build
```

GitHub Actions runs lint and build for pull requests and publishes successful builds from `master` to GitHub Pages. Browser checks cover gallery filters, comments, image selection, form reset, validation, and upload failure recovery. There is no committed automated browser test suite.

## Rough edges

- This is a training interface, not a production photo-sharing service. Submissions depend on the external academy server and do not become new gallery posts here. Comments are read-only.
- The original fixed-width layout is intended for desktop browsers; it is not optimized for phones.
- The original build and lint stack is retained with compatible patches. Legacy development dependencies still produce `npm audit` warnings; they are not shipped with the static site. Uploads have no client-side size limit.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
