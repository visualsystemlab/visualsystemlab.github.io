# Visual System Lab website

A static website: plain HTML, CSS and JavaScript, with no build step.
Open `index.html` in a browser to view it, or upload the whole folder to any web host.

## Folder layout

```
index.html              The page: header, Home, Team, Publications, footer
css/site.css            All styles (colours and fonts are set at the top)
js/site.js              Page behaviour: views, publication cards, BibTeX, image overlay, news
data/publications.js    The publication list and the six papers shown on the home page
data/team.js            The lab members shown on the Team page
data/news.js            The news items shown on the home page
data/research.js        The research themes shown on the home page
data/join.js            The Join us text and contact details on the Team page
img/                    Publication thumbnails (3:2), member photos, DGIST logo
img/full/               Full-size images and animations opened when a thumbnail is clicked
pdf/                    PDFs hosted with the site
```

## Common edits

**Add a publication.** Open `data/publications.js`, copy one block in `PUBS`, and edit it.
Put a 3:2 thumbnail (about 450x300) in `img/` and the full-size version, with the same
file name, in `img/full/`. Entries are listed newest first.

**Choose the papers on the home page.** Edit the `HOME` list at the bottom of
`data/publications.js`. Each entry is the start of a paper title.

**Add a member.** Open `data/team.js`, copy one block in `TEAM`, and edit it.
Put a square photo in `img/`; it is shown as a circle. Without a photo, the initials are shown.
Every name in `TEAM` is shown in bold in publication author lists.

**Add news.** Open `data/news.js`, copy one block to the top of `NEWS`, and edit it.
The first five items are shown; the rest appear under "More news" automatically.

**Edit research themes.** Open `data/research.js` and edit, add or remove a block in `RESEARCH`.

**Edit Join us or contact details.** Open `data/join.js` and edit the text.

**Change text.** The headline and the section headings are plain text in `index.html`.

**After changing a script, data or style file.** Raise the number after `?v=` on the `<script>` lines
at the bottom of `index.html` (and on the `css/site.css` line at the top), so visitors' browsers fetch the new files instead of cached ones.

**Change colours or fonts.** Edit the `:root` block at the top of `css/site.css`
(light theme) and the two dark-theme blocks below it.

## Publishing on GitHub Pages

1. Create a repository (for a lab address, name it `<organisation>.github.io`).
2. Upload everything in this folder to the repository root, keeping the folders.
3. In the repository, open Settings > Pages and set the source to the `main` branch, root folder.
4. The site appears at `https://<organisation>.github.io/` after a minute or two.

## Notes

- The DGIST logo was converted from a print standards sheet, so its colours are approximate.
  Replace `img/dgist.svg` and `img/dgist-mark.svg` with DGIST's official web logo if you have it.
- The email address is assembled by `js/site.js` so it is not written out in the page text.
- Fonts (Open Sans) load from Google Fonts, so the site needs an internet connection to show them.
