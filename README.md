# Yahia Zagad

[![Site](https://github.com/unknownyahia/unknownyahia.github.io/actions/workflows/site.yml/badge.svg)](https://github.com/unknownyahia/unknownyahia.github.io/actions/workflows/site.yml)

**My portfolio: a watch with seven small dials, one for each project.** Every dial runs on its project’s own numbers, and every project page ends with what is not proven yet.

### [Open it](https://unknownyahia.github.io/)

[![The first page: the name Yahia Zagad beside a watch with seven small dials](public/cards/home.png)](https://unknownyahia.github.io/)

## Worth a look

- **The watch is no picture.** It is drawn from numbers: real inspection visits, real places in Qatar, the syllables of a real line of verse. The bead shows the second, and the middle dial the time in Qatar.
- **It has a back, too.** Nine principles are engraved in the steel, and behind the glass runs the loop. Whichever principle one points at turns to the top.
- **One line of verse can be broken.** Choose another last word, and the page shows where the meter breaks: at the word that [Khalīl’s](https://github.com/unknownyahia/khalil-arabic-poetry) verifier names.
- **Names travel.** From one page to the next, a project’s name and its dial move to their new place. Browsers that cannot do that just change the page.
- **The small watch follows.** Its bead shows how far down the page one is, and a click leads back to the top. It never lies on what somebody reads.
- **Nothing comes from anywhere else.** No trackers, no cookies, no outside fonts or scripts, and a [content security policy](astro.config.mjs) that would refuse them.
- **It is tested like the projects it shows.** [The tests](tests) follow every link, check the accessibility rules that a program can check, and try eleven screen widths, a keyboard, less motion and no JavaScript. Whatever moves is tried in the engines of Chrome, Firefox and Safari.

## Change something

| What | Where |
| --- | --- |
| Names, links, the email address, the line next to the watch | [src/data/site.ts](src/data/site.ts) |
| The public code of a project | `code` in the same file. As long as it is `null`, the project has no button for it, and the footer does not count it |
| The principles, the working rules, the mistakes | [src/data/principles.ts](src/data/principles.ts) |
| A part of the first page | [src/components/home](src/components/home) |
| The page of a project | [src/pages/projects](src/pages/projects) |
| Colours, letters, widths | [src/styles/site.css](src/styles/site.css) |
| Pictures | [src/assets](src/assets). The build makes the small and the large sizes |
| The date below the numbers | `asOf` in [src/data/site.ts](src/data/site.ts), after you have compared the numbers with the projects. The mistakes and decisions are counted in `onRecord` in [src/data/principles.ts](src/data/principles.ts) |

After a name, a colour or a dial has changed, `npm run cards` draws the pictures for shared links again.

## Run it

With Node 24:

```sh
npm ci
npm run dev        # then open http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run build` | the finished site, in `dist`. The first time takes some minutes, for the pictures |
| `npm run verify` | builds it and runs every check: types, HTML, links, accessibility, screen sizes, and the parts that move. Once before that: `npx playwright install` |
| `npm run cards` | the pictures for shared links, and the icons |

## Put it online

[A workflow](.github/workflows/site.yml) tests every change. What is on `main` and has passed goes to GitHub Pages by itself. Once, by hand: *Settings > Pages > Source: GitHub Actions*.

## Not proven yet

- Nobody has read it with a real screen reader yet.
- The engine of Safari was tried on Linux, not on a real iPhone or Mac.

## How it was made

By [Yahia Zagad](https://github.com/unknownyahia), with [Astro](https://astro.build). [Claude](https://claude.com) was my tool for it, for the design as well as for the code and the tests.

## What belongs to others

- The loop behind the glass: after the five-step process of [Ray Dalio](https://www.principles.com/).
- The letters: [Kumbh Sans](https://github.com/xconsau/KumbhSans), [Amiri](https://github.com/aliftype/amiri) and [Reem Kufi](https://github.com/aliftype/reem-kufi), under the SIL Open Font License.
- The coast on Tuhfa’s dial: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. The places on it: [Overture Maps](https://overturemaps.org/).
- The inspection visits: [Wake County Open Data](https://data-wake.opendata.arcgis.com/), CC BY 4.0.
