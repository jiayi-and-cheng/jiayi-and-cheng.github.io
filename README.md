# jiayi-and-cheng.github.io

Wedding website for Jiayi & Cheng, published at https://jiayi-and-cheng.github.io/ from the `main` branch.

Plain static site, no build step: edit the HTML files directly. All links are relative.

| Page      | File             |
|-----------|------------------|
| Home      | `index.html`     |
| Our Story | `story.html`     |
| FAQ       | `faq.html`       |
| Venue Map | `venue-map.html` |
| RSVP      | `rsvp.html`      |

- `styles.css`: every style, shared by all pages
- `script.js`: header show/hide on scroll, mobile menu, gallery lightbox
- `fonts/`: self-hosted Google Fonts with their licenses (served from this site, so pages never wait on Google's servers, which are blocked in mainland China)
- `images/`: web-sized images

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## RSVP link

The RSVP page button points to a placeholder. In `rsvp.html`, replace `https://forms.gle/REPLACE-WITH-YOUR-FORM-ID` with your Google Form's share link.

## Fonts

Cormorant (headings), EB Garamond (body text), Cousine (story text) and Noto Sans SC (Chinese).
`fonts/noto-sans-sc-subset.woff2` contains only the Chinese characters currently on the site. New Chinese characters still display, in the device's own Chinese font (PingFang, Microsoft YaHei), which looks nearly identical.
To refresh the subset, download the font file referenced by `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400&text=` followed by every Chinese character on the site.

## Images

Full-size originals go in `originals/`, which is git-ignored. Web copies in `images/` are about 2400 px wide for the two header images and at most 1600 px for the rest (long edge for portrait images), with all metadata stripped. Opaque images are JPEG (quality 76); images with transparency are WebP.

The current copies were made from the images on the old Squarespace site. To use full-resolution originals, regenerate each file below from its source:

| `images/` file                 | Source file                                |
|--------------------------------|--------------------------------------------|
| `hero.jpg` (also RSVP page)    | WaterColor_Hero_updated.jpg                |
| `venue-map.jpg`                | Venue Map_Guest.jpg                        |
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
| `venue-illustrated-map.jpg`    | Updated_Map_2.png                          |
| `logo.png`, `favicon.png`, `apple-touch-icon.png` | JC Logo.png (400 px; icons are the logo on rose) |

After replacing an image, update the `width` and `height` attributes on its `<img>` tags to the new pixel size. They only set the aspect ratio, so they matter only if the shape changes.
