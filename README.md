# Proxima Cloud CRM: 2026 in review

A one-page site with scroll-driven animation, in English, Ukrainian, Russian, and Brazilian Portuguese. No libraries.

Preview: https://singingfoot.github.io/proxima-2026-in-review/

Ukrainian version of this file: [README.uk.md](README.uk.md)

## What is in the repository

- `embed/proxima-2026-blog-….html`: ready-to-paste blocks for the proximacloudcrm.com blog, one per language.
- `embed/proxima-2026-block-….html`: the same blocks for proximaresearch.com.
- `embed/SEO.md`: page titles, descriptions, and keywords.
- `src/`: source code and texts. Edit only these files. `python3 src/build.py` generates the rest (Python 3 only, no packages).
- `index.html`, `uk.html`, `ru.html`, `pt.html`, `assets/`: the standalone preview.

Publish on one site only. If the page must be on both, set a `canonical` on the copy that points to the main page, so that they don't compete in search.

## Publish on the proximacloudcrm.com blog (WordPress + Elementor)

Files: `embed/proxima-2026-blog-en.html`, `-uk`, `-ru`, `-pt`. Tested on a local copy of a blog article, not on the live site. You need administrator rights, because WordPress removes `<style>` and `<script>` for users without `unfiltered_html`.

1. Create the post and its translations in WPML. Their addresses must match the `blog-…` lines in `src/embed-urls.txt`. The addresses there are suggestions: if yours differ, write them in that file and run `python3 src/build.py`. Otherwise the language switcher will open the wrong pages.
2. In Elementor > Theme Builder, create a separate Single Post template that contains only a full-width Post Content widget, with no title and no featured image. In the display conditions, select only this post and its translations. The block also works in the standard template, but the blog title and cover image appear above it, and the page gets two H1 headings.
3. In each post, add an HTML widget and paste the whole content of the file for that language. Styles, script, and photos are already inside.
4. Fill in the category, the featured image (it is shown in the blog list), and the SEO fields from `embed/SEO.md`.
5. Check the draft with Preview before you publish.

## Embed on proximaresearch.com (WordPress)

1. Create four pages, one per language, with a full-width template if there is one. Write their real addresses in `src/embed-urls.txt` and run `python3 src/build.py`.
2. Add a **Custom HTML** block.
3. Paste the whole content of the file for that language: `embed/proxima-2026-block-en.html`, `-uk`, `-ru`, or `-pt`.

## Good to know

- All styles are scoped to `.pyr26` and don't affect the rest of the site. The block stretches to the full width of the window by itself.
- Colors, buttons, and fonts follow proximacloudcrm.com: Manrope for headings, Work Sans for text (Roboto in Ukrainian and Russian). The embed blocks use the fonts of the host site and fall back to Roboto.
- The Proxima Cloud CRM logo in the corner is only on the standalone pages. In the blog, the site header shows it.
- **Smaller files:** each block is about 540 KB because the photos are inside. To make it much smaller, upload all `.webp` files from `assets/img/` and `assets/img/team/` to one folder on the server, run `python3 src/build.py --images https://address/of/folder/`, and paste the `-linked-` files from `embed/` instead.
- Don't use an iframe: the animation can't see the page scroll from inside it.

## Change the text

English text is in `src/fragment.html`, translations are in `src/translations.txt` (four lines per text), and article links for each language are in `src/links.txt`. If you change an English text, change the first line of its entry in `translations.txt` too. If an entry is missing, the build stops and names it. Then run `python3 src/build.py`.

To remove a photo from the carousel, delete its `<li>` in `src/fragment.html` (section `pyr-people`) and rebuild.

## Preview locally

Open `index.html` in a browser. The cross at the top of the first screen switches languages.

The preview on GitHub Pages is built from `main`, `/ (root)`. Its four pages have `noindex`, so search engines don't show the temporary version. The embed blocks don't have it.
