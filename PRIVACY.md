# Privacy Policy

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

### Advertising Cookies and How to Opt Out

Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the Internet.

- **Personalized Google ads:** turn them off in [Ads Settings](https://adssettings.google.com/).
- **Personalized ads from other vendors:** opt out at [aboutads.info](https://www.aboutads.info/choices/) or, in Europe, [youronlinechoices.eu](https://www.youronlinechoices.eu/).
- **Google Analytics:** install the [opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).

You can also block or delete cookies in your browser settings. The calculator still works without them, but it may not remember your number and theme.

## Third Parties

When using the deployed GitHub Pages site, GitHub may process standard web request data according to GitHub's own policies. External links in the README or footer navigate away from this project.

## Contact

Open a GitHub issue for privacy-related documentation corrections. Report security-sensitive privacy issues through [SECURITY.md](SECURITY.md).
