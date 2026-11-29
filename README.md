# jiayi-and-cheng.github.io

Wedding website for Jiayi & Cheng, published at https://jiayi-and-cheng.github.io/ from the `main` branch.

Plain static site, no build step: edit the HTML files directly. All links are relative.

| Page      | File             |
|-----------|------------------|
| Home      | `index.html`     |
| Our Story | `story.html`     |
| Venue Map | `venue-map.html` |
| FAQ       | `faq.html`       |

- `styles.css`: every style, shared by all pages
- `script.js`: header show/hide on scroll, mobile menu, gallery lightbox
- `fonts/`: self-hosted web fonts with their licenses
- `images/`: web-sized images

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Fonts

English: Cormorant (headings), EB Garamond (body text) and Cousine (story text), from Google Fonts.
Chinese: LXGW WenKai (霞鹜文楷) v1.530 from https://github.com/lxgw/LxgwWenKai.

`fonts/lxgw-wenkai-subset.woff` contains only the Chinese characters currently on the site. Any new Chinese character still displays, in the device's own Kai-style font (楷体), which looks similar.
To refresh the subset, download `LXGWWenKai-Regular.ttf` from the project's releases and run, with every Chinese character on the site saved in `chars.txt`:

```sh
pyftsubset LXGWWenKai-Regular.ttf --text-file=chars.txt --flavor=woff --no-hinting --name-IDs='*' --output-file=fonts/lxgw-wenkai-subset.woff
```

## Images

Full-size originals go in `originals/`, which is git-ignored. Web copies in `images/` are about 2400 px wide for the home page header image and at most 1600 px for the rest (long edge for portrait images), with all metadata stripped. Opaque images are JPEG (quality 76); images with transparency are WebP.

The current copies were made from the images on the old Squarespace site. To use full-resolution originals, regenerate each file below from its source:

| `images/` file                 | Source file                                |
|--------------------------------|--------------------------------------------|
| `hero.jpg`                     | WaterColor_Hero_updated.jpg                |
| `venue-map.jpg`                | Venue Map_Guest.jpg, with the "Welcome/ Cocktail" label edited to read "Welcome" (redo this edit on any replacement) |
| `timeline-welcome.jpg`         | Cave_exterior_Watercolor.png               |
| `timeline-wine-tasting.jpg`    | Cave_Watercolor.png                        |
| `timeline-ceremony.jpg`        | Beringer watercolor.png                    |
| `timeline-cocktail-hour.jpg`   | Watercolor Farmhouse at Golden Hour.png    |
| `timeline-reception.jpg`       | Watercolor Forest Garden Reception.png     |
| `timeline-after-party.jpg`     | Hudson House_Watercolor_3.png.jpg          |
| `dress-code.jpg`               | Dress code_Update.png                      |
| `dress-code-palette.webp`      | Dress code_Transparent.png (800 px wide)   |
| `gallery-masked-couple.jpg`    | Masked Couple, Almost Kissing.png          |
| `gallery-hot-air-balloon.jpg`  | Watercolor Hot-Air Balloon Romance.png     |
| `gallery-graduation.jpg`       | Watercolor Graduation Corridor Embrace.png |
| `story-hong-kong.webp`         | Hongkong.png                               |
| `story-laptop.webp`            | Laptop.png                                 |
| `story-coffee.webp`            | coffee.png                                 |
| `story-flights.webp`           | Fly_2.png                                  |
| `story-ring.jpg`               | the Ring.png                               |
| `story-proposal-room.jpg`      | Watercolor Proposal Room_2.jpg             |
| `story-travel-memories.jpg`    | Watercolor Travel Memories_ 2022–2025.png  |
| `story-coins.jpg`              | Watercolor Keepsake Coins with Heart.png   |
| `beringer-map.jpg` (Venue Map and FAQ pages) | Beringer Vineyards map, updated version with the stone Hudson House drawing |
| `logo.png`, `favicon.png`, `apple-touch-icon.png` | JC Logo.png (400 px; icons are the logo on rose) |

After replacing an image, update the `width` and `height` attributes on its `<img>` tags to the new pixel size. They only set the aspect ratio, so they matter only if the shape changes.
