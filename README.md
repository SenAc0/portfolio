# Portfolio

A personal portfolio built with Astro and Tailwind CSS, available in Spanish and
English. The content lives in separate files from the code, so updating the site
means editing YAML and Markdown — not components.

## Stack

- [Astro](https://astro.build) 7 — static site generation and routing
- [Tailwind CSS](https://tailwindcss.com) 4 — styles
- TypeScript

## Requirements

Node.js 22.12.0 or later.

## Commands

| Command           | Action                                           |
| :---------------- | :----------------------------------------------- |
| `npm install`     | Install dependencies                             |
| `npm run dev`     | Start the dev server at `localhost:4321`         |
| `npm run build`   | Build the production site to `dist/`             |
| `npm run preview` | Preview the build locally before deploying       |

## Setting up your content

`src/content/` is excluded from git because it holds personal information. The
repository only tracks the `.example` templates, so after cloning you need to
create your own copies.

**1. Duplicate each YAML template** in `src/content/` and drop the `.example`
suffix (`me.yaml.example` → `me.yaml`):

| Section         | File                   | Notes                                    |
| :-------------- | :--------------------- | :--------------------------------------- |
| Presentation    | `me.yaml`              | Name, city, email, social links          |
| About me        | `aboutme.yaml`         | Intro paragraph                          |
| Experience      | `experience.yaml`      | One entry per job                        |
| Education       | `education.yaml`       | One entry per degree or program          |
| About this site | `aboutthissite.yaml`   | Closing section                          |

Each file carries both languages side by side, under an `es` and an `en` key.

Dates in `experience.yaml` and `education.yaml` use `MM/YYYY` or `DD/MM/YYYY`.
Leaving `date_end` empty marks the entry as current, and the site renders it as
*Presente* / *Present*.

**2. Add your projects** as Markdown files (see the next section).

**3. Drop your project images** into `src/content/projects/_images/<project>/`,
and reference them from the Markdown with a **relative** path:

```
src/content/projects/_images/my-project/logo.png   ← the file on disk
                  ../_images/my-project/logo.png   ← what you write
```

The relative path is what hands the file to Astro's image pipeline: it resizes
the image, converts it to WebP, generates several widths so a phone never
downloads the desktop version, and writes `width`/`height` into the HTML so the
layout does not jump while it loads. Drop a 4 MB screenshot in and the site
serves about 40 KB of it on mobile.

Site-wide graphics that are not project content — the favicon, the social icons,
the background — stay in `public/` and keep their absolute `/file.svg` paths.

`npm run dev` validates every file against the schemas in
[`src/content.config.ts`](src/content.config.ts), so a missing or misspelled
field fails loudly instead of rendering a blank section.

## Projects

Projects are Markdown, one file per project **and per language**:

```
src/content/projects/
├── es/
│   ├── my-project.md
│   └── another-project.md
└── en/
    ├── my-project.md
    └── another-project.md
```

The file name is the URL slug: `my-project.md` is published at
`/project/my-project` in Spanish and `/en/project/my-project` in English. Use
[`es/project-example.md.example`](src/content/projects/es/project-example.md.example)
as a starting point.

The frontmatter holds the card data and the body holds the long description:

```markdown
---
title: My Project
year: 2026
description_brief: One line about the project, shown on the home page card
logo: ../_images/my-project/logo.png
---

A longer description of the project, its goals and the **technologies** used.

![Main screens of the application](../_images/my-project/screens.png)

The code is on [GitHub](https://github.com/your-user/my-project).
```

| Field               | Shown on                                       |
| :------------------ | :--------------------------------------------- |
| `title`             | Card and detail page                           |
| `year`              | Card and detail page; also sets the order       |
| `description_brief` | Card on the home page                          |
| `logo`              | Card and detail page                           |
| Markdown body       | Detail page only                               |

Because the body is Markdown, screenshots need no extra setup — write
`![description](../_images/...)` wherever the image belongs in the text. Bold
text, links, lists and headings work the same way, and raw HTML passes through
when you need something Markdown lacks.

Two rules worth knowing:

- **Projects are ordered by `year`, newest first.** The file name has no effect
  on the order.
- **Every project must exist in both languages.** If `es/my-project.md` has no
  `en/my-project.md`, the build fails and names the missing file, rather than
  publishing a card that leads to a 404.

## Languages

Spanish is the default locale and serves from the root (`/`); English serves from
`/en/`. Interface strings — navigation, section titles, button labels — live in
[`src/i18n/ui.ts`](src/i18n/ui.ts), with `es` defining the canonical keys: if a
key is missing from `en`, TypeScript flags it there instead of leaving an
`undefined` on the page.

## Project structure

```text
/
├── public/
│   └── *.svg                # favicon, social icons, background
├── src/
│   ├── components/          # sections and cards
│   ├── content/             # your content (not in git)
│   │   ├── *.yaml
│   │   └── projects/
│   │       ├── {es,en}/*.md
│   │       └── _images/     # logos and screenshots
│   ├── content.config.ts    # collection schemas
│   ├── i18n/ui.ts           # interface strings
│   ├── layouts/
│   ├── pages/               # / in Spanish, /en/ in English
│   ├── styles/global.css
│   └── utils/
└── astro.config.mjs
```

## License

Code released under the [MIT License](LICENSE). The personal content in
`src/content/`, images included, is not part of it.
