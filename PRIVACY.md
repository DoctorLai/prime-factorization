# Privacy

Prime Factorization is a static client-side app.

## Data Collection

The app does not send entered numbers to an application server. Factorization runs in the browser. The deployed site also loads Google Analytics and Google AdSense; see [Analytics and Advertising](#analytics-and-advertising).

## Local Storage

The app stores the dark mode preference in `localStorage` under the `darkMode` key and the last entered number under the `primeFactorizationNumber` key. These values stay in the user's browser and can be cleared through browser site-data settings.

## Analytics and Advertising

The deployed site loads two Google services. Each can be turned off in [site.config.json](site.config.json):

- **Google Analytics** measures visits. The [shared script](https://doctorlai.github.io/ga.js) from `doctorlai.github.io` loads Google Tag Manager from `www.googletagmanager.com` on HTTPS pages.
- **Google AdSense** shows ads using Google's script from `pagead2.googlesyndication.com`.

Google may receive your IP address, browser and device details, and the page URL. It may use cookies or similar technologies to measure visits and to deliver, measure, and personalize ads, subject to applicable consent choices. The app does not pass the numbers you enter to these services. See [how Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites), [Google's advertising privacy information](https://policies.google.com/technologies/ads), and the [Google Privacy Policy](https://policies.google.com/privacy).

## Third Parties

When using the deployed GitHub Pages site, GitHub may process standard web request data according to GitHub's own policies. External links in the README or footer navigate away from this project.

## Contact

Open a GitHub issue for privacy-related documentation corrections. Report security-sensitive privacy issues through [SECURITY.md](SECURITY.md).
