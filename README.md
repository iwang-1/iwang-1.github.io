# iwang-1.github.io

**Live at <https://iwang-1.github.io/>**
[![deploy](https://github.com/iwang-1/iwang-1.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/iwang-1/iwang-1.github.io/actions/workflows/deploy.yml)

![Home page: a large Ivan Wang title on a dark navy background, with a summary of my role, studies and what I'm looking for](docs/live-home.png)

My personal portfolio: projects, open source fixes and work experience, in one
page. I'm looking for new-grad software engineering roles.

## What's on the page

- **Cover:** who I am and what I'm looking for, with the name typing itself in.
- **Work at AWS:** the agent workflow I built, with a short animation.
- **Things I've built:** all my projects in a rotating window. Use the arrow
  buttons, the arrow keys or swipe; each project has its own small animation.
- **Open source:** one bug fix per company, from projects at Netflix, Google,
  Meta, Uber, Airbnb, Spotify, Datadog, Apple and Microsoft.
- **Experience:** every role in order, from my current internship back to
  community work.
- **Contact:** email, LinkedIn and GitHub.

A **Pause motion** button stops every animation, and the page also respects the
visitor's reduced-motion setting.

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
