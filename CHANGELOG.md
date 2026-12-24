# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses date-based versions while it does not publish package releases.

## [Unreleased]

### Added

- Added Google Analytics, through the shared `doctorlai.github.io/ga.js` script, and Google AdSense to production builds. Each can be switched on or off in `site.config.json`, which also sets the AdSense client ID.
- Added a canonical URL, and included the app's text in the built `index.html` for crawlers that do not run JavaScript.
- Added a [tutorial](https://doctorlai.github.io/prime-factorization/docs/), published with the app and linked from its footer.
- Added a privacy policy link to the app, and Google's advertising cookie notice and opt-out links to `PRIVACY.md`.
- Added `sitemap.xml`.
- Added prime counts to the app: totals up to 1,000,000, and the number in each range of 100 up to 2000. The list of primes is now grouped by range.

### Changed

- Updated `PRIVACY.md` to describe the Google Analytics and AdSense scripts on the deployed site.
- Rewrote the page description and keywords to describe the calculator instead of its framework.
- Replaced the broken DeepWiki badge in the README with a text link.
- Folded the README activity badges.
- Stopped Dependabot from proposing ESLint 10, which `eslint-plugin-react` does not support yet.

### Fixed

- Corrected the message for 1, which was described as a composite number.
- Stopped a number too large to factor from freezing the app again on the next visit.
- Kept the app working when browser storage is blocked or full, which left a blank page.
- Removed the white border around the page in dark mode.
- Corrected the documented Node.js version to 22, matching `.nvmrc`.
- Removed a stale roadmap item for GitHub Pages deployment automation, which already exists.

## [2026.7.10] - 2026-07-10

### Added

- Added ESLint, Vitest coverage thresholds, and a full `npm run check` command.
- Added GitHub pull request coverage reporting with Vitest coverage output.
- Added repository governance docs, Dependabot configuration, PR template, `.gitattributes`, and `.nvmrc`.
- Added a GitHub Action-backed JavaScript percentage badge data generator.
- Added focused app interaction tests for prime/composite input, invalid input, and dark mode persistence.

### Changed

- Updated package metadata from the old converter project name to Prime Factorization.
- Updated the project version to `2026.7.10`.
- Expanded README badges, setup instructions, and command documentation.

### Removed

- Removed stale YAML, crypto, Jest, and Babel dependencies/configuration that were not used by the current Vite/Vitest app.
