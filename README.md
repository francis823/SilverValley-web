# Trattoria Lunetta

A showcase site for a fictional restaurant, built as a demo piece for client
meetings. The restaurant does not exist; every name, price, address and
telephone number on it is invented.

**Via della Lunetta 7, Roma. Est. 1974. One room, twenty tables.**

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Home — the story, the room, a menu teaser, hours |
| `menu.html` | The full menu, set as a typed card with dot leaders |
| `reserve.html` | The floor plan, and the table picker |

## The idea

The restaurant is named after the *lunetta* — the half-moon window above a
door. That arch is the geometry the whole site is built on: it is the hero
illustration, the logo mark, the glyph on every menu course, the empty state
in the booking panel, and the symbol drawn above the door on the floor plan.

## The table picker

The whole room is drawn to scale — the window onto the street, the door
swing, the bar, the kitchen pass, and twenty tables. Each table has a name,
a seat count and a history.

- Availability is **deterministic**, hashed from date + time + table id, so
  the room never contradicts itself between reloads. Peak services are
  genuinely busier than quiet ones.
- **Party size is a real constraint** — a table smaller than the party is
  refused, and says why.
- The calendar knows the business: Sunday is lunch only, Monday is closed,
  and parties over six fall back to the telephone.

There is no backend. Bookings are confirmed in the page and go nowhere.

## Built with

Nothing. Hand-written HTML, CSS and JavaScript, no build step and no
dependencies. The only external request is Google Fonts (Fraunces, Karla,
Courier Prime).

Every image is drawn in CSS or inline SVG — the fanlight window, the still
life, the floor plan, the paper grain, the halftone. There is no photography
and no image files at all.

## Running it

Open `index.html`. That is the whole thing — it works from the filesystem
with no server, which is the point on bad meeting-room wifi.

To serve it as it runs in production (clean URLs, so `/menu` rather than
`/menu.html`):

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Deploying

Static, so any host works. `vercel.json` sets `cleanUrls` and caching for
`/assets`. On Vercel, import the repo and pick **Other** as the framework —
there is no build command and no output directory.

## Accessibility and support

- Works without JavaScript: content is visible, only scroll reveals are lost.
- Tables in the floor plan are keyboard-reachable and labelled.
- `prefers-reduced-motion` is honoured throughout.
- Verified with no horizontal overflow at 390px, 768px and 1440px.
