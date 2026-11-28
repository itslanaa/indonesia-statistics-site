# Indonesia in Numbers — National Statistics

[![Best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/itslanaa/indonesia-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/itslanaa/indonesia-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A working national statistics site for Indonesia, built from static files
with no build step and no network request. Every figure names its source
and year: BPS — Statistics Indonesia, the World Bank, the United Nations,
Dukcapil and Bank Indonesia.

## What it covers

- **Home** — six headline indicators plus the population story, 2020–2025
- **Population** — 284.44 million in 2025 (BPS), age, fertility, urban share
- **Economy** — GDP $1.40 trillion in 2024 (World Bank), growth, prices, Gini
- **Employment** — unemployment 4.91% in August 2024 (BPS Sakernas)
- **Health** — life expectancy 71.3 years in 2024 (World Bank)
- **Education** — literacy 96.67% in 2024 (BPS), schooling, internet use
- **Poverty** — 8.57% in September 2024 (BPS), poverty line, HDI
- **Regions** — the 38 provinces, ranked and filterable by island
- **Sources** — every source, and how the figures were checked

## How it works

Open `app/index.html` in a browser (or serve `app/` with any static
server). Pages are hash routes; charts are hand-drawn SVG computed from
the figures in `app/data.js`. Year selectors, the chart toggle and the
region filter all work — they re-render the page from the same data.

Source files, one job each:

- `app/data.js` — every verified figure, with source and year
- `app/charts.js` — bar, line and ranked-bar SVG builders
- `app/views.js` — one render function per page
- `app/router.js` — hash routing and control wiring
- `app/style.css` — the site's own design
- `app/index.html` — the shell

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080 (dev helper, not part of the entry)
```

Or build the submission output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored library
(`vendor/makefun-frontend.ts`, unchanged from the kit).

## Figures

Figures are facts with attribution, checked against the publisher's own
release before they were written here. See the Sources page in the site
for the full list and the method notes.
