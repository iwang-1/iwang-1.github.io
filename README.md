# iwang-1.github.io

**Live at <https://iwang-1.github.io/>**
[![deploy](https://github.com/iwang-1/iwang-1.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/iwang-1/iwang-1.github.io/actions/workflows/deploy.yml)

![Home page: a large Ivan Wang title on a dark navy background, with a summary of my role and studies](docs/live-home.png)

My personal portfolio: projects, open source fixes and work experience, in one
page.

## What's on the page

- **Cover:** who I am, with the name typing itself in.
- **Work at AWS:** the work I did, as a five-step stepper (each step has its own picture, advancing on a timer, with buttons and arrow keys) and a before/after bar (about a week to about a day).
- **Things I've built:** my projects in a rotating window, nine headline
  projects first (parallax-kv, accretion-db, lodestone, nki-tiny-llama,
  nki-repair-bench, RelayBench, agent-sandbox, llm-gateway, ledger-agent). Use
  the arrow buttons, the arrow keys or swipe; each project has its own small
  animation, and every result comes from that repo's README.
- **Open source:** one card per company (Microsoft, NVIDIA, Uber, Apple, Google, Meta,
  Netflix, Notion, Snowflake, Confluent, UMD Observatory), each linking to a pull request, plus a
  link to the full live list on GitHub. The cards carry no status labels.
- **Experience:** every role in order, from my current internship back to
  community work.
- **Contact:** email, LinkedIn and GitHub.

A **Pause motion** button stops every animation and the AWS stepper. With a reduced-motion
setting the graphics stay still, but the AWS steps still advance.

## How it's published

The published page is a single static file, [`static/index.html`](static/index.html),
with its styles and scripts inside it. There is no build step and nothing to
install.

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publishes the
`static/` folder to GitHub Pages on every push to `main`.

| File in `static/` | Purpose |
| --- | --- |
| `index.html` | The whole portfolio |
| `portfolio-cover.png`, `og.png` | The image shown when the link is shared |
| `projects/`, `experience/` | Old addresses that redirect to the matching section |
| `404.html` | Page shown for unknown addresses |
| `robots.txt`, `sitemap.xml` | Search engine files |

To change the site, edit `static/index.html` and push to `main`. To look at it
locally, open the file in a browser.

The page makes no requests to other sites and has no trackers or analytics.

## Older version of the site

The rest of the repository, including `src/`, `scripts/`, `verify.mjs` and the
`PRODUCT.md`, `DESIGN.md` and `FACTS.md` notes, is the earlier multi-page React
site. It is kept for reference and is **not what is published now**, so those
notes describe the previous design.
