<p>
<a href="https://sashazaicev.github.io/portfolio-zaicev/">
  <picture>
    <source media="(max-width: 600px)" srcset="./docs/cover-mobile.png">
    <img src="./docs/cover.png" width="100%" alt="Aliaksandr Zaitsau | Frontend Portfolio | React, Vite and GitHub Pages">
  </picture>
</a>
</p>

**[Explore the live portfolio](https://sashazaicev.github.io/portfolio-zaicev/)** · [Русская версия](https://sashazaicev.github.io/portfolio-zaicev/ru/) · [Projects](https://sashazaicev.github.io/portfolio-zaicev/#projects) · [English CV](./public/cv-EN.pdf) · [Russian CV](./public/cv-RU.pdf) · [LinkedIn](https://www.linkedin.com/in/aleksandr-zaitsev/)

I’m Aliaksandr, a frontend developer. I built Checkup to help SEO specialists find the exact image behind a warning. At Skala Center, I cut mobile LCP from 7.1 to 1.4 seconds. Here’s how I approached those projects and four more.

Each project opens in a dialog. Switch languages to explore the stories, slides, video and CV in English or Russian.

## Selected work

[![Six projects on the live site, from the Checkup extension to a video of hidden interactions](./docs/projects.png)](https://sashazaicev.github.io/portfolio-zaicev/#projects)

| Project | My contribution |
| --- | --- |
| [Checkup](./public/cases/Checkup-Demo-EN.pdf) | Built a Chrome extension that connects an SEO warning to the exact element on the page. |
| [Skala Center](./public/cases/Skala-EN.pdf) | Prioritized the first banner and deferred the map. Mobile homepage LCP fell from 7.1 to 1.4 seconds in lab tests. |
| [Korona.by](./public/cases/Korona-EN.pdf) | Built responsive pages and reusable cards as part of the ARIOL retail redesign team. |
| [VeronAuto](./public/cases/VeronAuto-EN.pdf) | Designed a repair form where drivers can mark damage directly on a car diagram. |
| [COSMOS TV](./public/cases/COSMOS-TV-EN.pdf) | Migrated the Android app to React Native 0.77.3 and checked the main subscriber flows. |
| [Hidden interactions](https://sashazaicev.github.io/portfolio-zaicev/cases/Easter-Eggs-EN.mp4) | Made five small surprises for Outleto, VeronAuto and Mcoffee, including a cookie you can eat. |

## Inside the portfolio

<img src="./docs/desktop.png" width="100%" alt="English homepage in dark mode with the project and GitHub links">

[prerender.mjs](./prerender.mjs) generates a static HTML page for each language, including the project summaries, canonical URL and alternate language links. [App.jsx](./src/App.jsx) preserves the current section and theme when visitors switch languages.

[Projects.jsx](./src/Projects.jsx) tracks the selected project by ID. [Cases.jsx](./src/Cases.jsx) pairs each story with its screenshots and localized media. A native dialog lets visitors close a case with Escape and return to the same card.

<details>
<summary>Mobile layouts in English and Russian</summary>

<p align="center">
  <img src="./docs/mobile.png" width="42%" alt="English mobile homepage in dark mode">
  <img src="./docs/mobile-light.png" width="42%" alt="Russian mobile homepage in light mode">
</p>

</details>

<details>
<summary>Inside a case study</summary>

![Checkup case study with the extension interface, project notes and links to the Chrome Web Store and slides](./docs/checkup.png)

</details>

## PageSpeed Insights

I tested the [portfolio homepage](https://sashazaicev.github.io/portfolio-zaicev/) on December 31, 2026. Each row shows the median of three Google PageSpeed Insights runs with Lighthouse 13.9.0. These are lab measurements. CrUX had no field data for this page.

| Device | Performance | SEO | LCP | CLS | TBT | Reports |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Mobile | 100 | 100 | 0.9 s | 0 | 0 ms | [1](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/ytk0xox854vvjko9za1u95?form_factor=mobile) · [2](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/pgj2p6mf6cz6ekyz570lcb?form_factor=mobile) · [3](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/btqfqnqc45rududd0dz3ms?form_factor=mobile) |
| Desktop | 100 | 100 | 0.2 s | 0 | 0 ms | [1](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/ytk0xox854vvjko9za1u95?form_factor=desktop) · [2](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/pgj2p6mf6cz6ekyz570lcb?form_factor=desktop) · [3](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/btqfqnqc45rududd0dz3ms?form_factor=desktop) |

I moved email delivery code out of the initial page load, prerendered both languages and preloaded the code symbol in the hero. Median LCP fell from [1.5 s](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/pm7ce0qd78bbaz1nena7bw?form_factor=mobile) to 0.9 s on mobile and from [0.4 s](https://pagespeed.web.dev/analysis/https-sashazaicev-github-io-portfolio-zaicev/pm7ce0qd78bbaz1nena7bw?form_factor=desktop) to 0.2 s on desktop.

I also replaced full-size PNG thumbnails with responsive WebP images. In separate cold-load tests in Chromium at 390 × 844 px and 1× pixel density, the eight project images transferred **97.2% fewer bytes** (2,190,038 → 62,368) before scrolling.

## Run locally

Use Node.js 24 and npm. The site uses React 16, Vite 7 and plain CSS.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). The demo form uses EmailJS and sends real messages to a test inbox. For work enquiries, please use [LinkedIn](https://www.linkedin.com/in/aleksandr-zaitsev/).

| Command | What it does |
| --- | --- |
| `npm test -- --maxWorkers=1` | Runs Vitest with jsdom. The [portfolio tests](./src/Portfolio.test.jsx) mock email delivery and cover retry, localization, theme switching and case dialogs. |
| `npm run build` | Generates English and Russian pages and a sitemap in `build/` with the [GitHub Pages base path](./vite.config.mjs) set to `/portfolio-zaicev/`. |
| `npm run deploy` | Builds the site and publishes it to the remote `gh-pages` branch. Requires write access. |

If you enjoy small surprises, try clicking the code symbol on the homepage three times.
