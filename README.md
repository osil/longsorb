# ลองสอบ · LongSorb — Web Screens (implemented)

A navigable, fully-responsive **desktop** implementation of the **LongSorb** design
(Thai civil-service exam-prep platform), built from the `LongSorb Web Screens.html`
canvas in the Claude Design project.

The source was a single "canvas" document of fixed-size mockups. This project turns
each one into a real, standalone, linked, responsive web page that shares one design
system. Every screen is a desktop web page (no phone-frame mockups).

## Run it

No build step or dependencies needed:

```bash
node serve.js          # then open http://localhost:8777
```

(or point any static file server at this directory). Opening the `.html` files via
`file://` also works — the icon sprite is injected by JS, not fetched.

## Screens (20)

| Section | Pages |
| --- | --- |
| หน้าแรก | `index.html` (Home **A**) |
| ค้นหา & สินค้า | `search.html`, `topic.html`, `topic-preview.html`, `bundle.html` |
| ซื้อ & เรียน | `cart.html`, `checkout.html`, `payment-status.html`, `learning.html`, `reader.html` |
| ทำข้อสอบ | `practice.html`, `mock-exam.html`, `result.html`, `review-wrong.html` |
| บัญชี & Auth | `account.html`, `refund.html`, `login.html`, `register.html` |
| Admin & Owner | `admin-review.html`, `owner-dashboard.html` |

> Home is variant **A** only. The earlier B/C variants were dropped.

## Layout & responsiveness

Every page uses the **same shell as Home** — a grey canvas with a 1440px rounded
frame and the Home navigation bar — so the whole set reads as one site. Pages
reflow to any viewport with **no horizontal scrolling** at any width.

- **Home / Admin / Owner** keep their native wide desktop layout (Home nav /
  admin sidebar). Grids collapse 4→2→1 columns, hero type scales down, nav links
  hide and the admin/owner sidebar collapses on narrow widths
  (breakpoints 1180 / 960 / 760 / 520px).
- **The other 17 screens** (former mobile mocks) sit inside the same Home frame:
  Home nav on top, then the screen content **centred within the frame**
  (`max-width` tuned per screen — forms ~460–600px, lists ~820–900px). The phone
  status bar / tab bar are removed and the bottom action bars flow in-place as
  footers of the content column.

## Navigation

- **"ทุกหน้าจอ" launcher** — floating button (bottom-right) opens a panel linking
  to all 20 screens.
- **Top nav** (logo / links / auth buttons) on every content page.
- **Flow wiring** — primary CTAs advance the real flow
  (search → topic → cart → checkout → payment → learning → reader → exam → result…).
- **Back buttons** are wired; the **mock exam** has a live countdown timer.

## Structure

```
assets/
  styles.css   # design system (extracted verbatim) + responsive implementation layer
  app.js       # icon sprite injection, screen launcher, navigation, timer
*.html         # one page per screen
build.js       # regenerates every page from _source_canvas.html
serve.js       # tiny static server
_source_canvas.html   # decoded original canvas (reference / build input)
```

Re-generate after editing the source or nav rules: `node build.js`.
