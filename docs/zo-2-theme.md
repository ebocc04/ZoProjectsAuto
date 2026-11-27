# Theme code: `ZO-2` — "Hethel"

**Zo' Projects × Lotus.** Say *"build this in ZO-2"* and reproduce everything below.

A real merger of lotuscars.com and tesla.com, not a recolour of ZO-1. Lotus
brings the voice: pure black, warm grey, solid Lotus yellow, colossal thin
uppercase Overpass, square corners, angled cuts. Tesla brings the discipline:
centred compositions, white space, a quiet UI font for data, soft corners on
controls only, restraint with colour.

Lotus values were taken from lotuscars.com's live CSS on 2026-11-07
(`#000`/`#fff` ~700 uses each, `#FDEF00` 318, `#F2F1F0` 173, Overpass family
throughout, 2–3px label tracking, 0–5px radii, 56px buttons).

Reference implementation: `zo-tesla-x-lotus-mockup-v2.html` on the Desktop.

---

## 1. Non-negotiables

Break any one and it stops looking like ZO-2.

1. **Two typefaces, strict jobs.** Overpass is the *voice*: headlines, big
   numerals, labels, buttons. Inter is the *reading* face: body copy, sub-text,
   data captions, input placeholders. Never swap them.
2. **Display type is thin, huge and uppercase.** Weight 100–300, 40–88px,
   negative tracking. One bolded phrase (600–700) per headline is the signature:
   `EVERY BOARD. <b>ONE LOT.</b>`
3. **Yellow is a block, never a tint.** `#FDEF00` appears as solid fills with
   black text: a hero cut, one featured tile, one full-bleed band, a primary
   button, an underline. Never as a pale wash, never as a status.
4. **Square surfaces, soft controls.** Tiles, tags, tables, search bar and
   bands are 0px radius. Only buttons and nav pills get 4px. This is the Tesla
   half of the merger and the contrast is deliberate.
5. **Angled cuts.** At least one `clip-path` diagonal per page (hero cut or
   band wedge). Straight boxes everywhere else.
6. **No photography.** Flat 2D inline SVG, as in ZO-1. On black, silhouettes
   are near-black fills with a faint white outline and at most one yellow line.

---

## 2. Colour

```css
:root{
  /* Lotus */
  --black:#000;         /* hero, table heads, bands, footer */
  --night:#101724;      /* Lotus navy-black, optional alternate dark */
  --grey:#F2F1F0;       /* warm grey tile fill — the default surface for cards */
  --grey-2:#E3E3E3;     /* hairlines, tracks, grid gutters */
  --grey-3:#B8B8B8;     /* idle rule */
  --yellow:#FDEF00;     /* THE accent — solid blocks only */

  /* Tesla */
  --paper:#FFFFFF;      /* page */
  --ink:#171A20;        /* text on light */
  --ink-soft:#393C41;   /* body on light */
  --ink-mute:#757575;   /* labels, captions (Lotus grey) */

  /* State — deeper than ZO-1 so they hold up on warm grey */
  --ok:#0F863F;         /* Lotus green */
  --warn:#B07A00;
  --bad:#E25043;        /* Lotus red */
  --info:#3E6AE1;
}
```

### Rules
- **One yellow moment per viewport.** The hero cut and the primary button can
  share a screen; a yellow tile and a yellow band should not.
- **On yellow, everything is black.** Labels, numerals, rules, dots.
- **On black:** body at `rgba(255,255,255,.7)`, labels at `.6`, dividers at
  `.12–.15`. Yellow is fine on black for the eyebrow label only.
- **State never fills a surface.** It lives in a 3px rule and a tag (see §5).

---

## 3. Typography

```css
@import url('https://fonts.googleapis.com/css2?family=Overpass:wght@100;200;300;400;600;700&family=Inter:wght@400;500;600&display=swap');
--display:'Overpass',-apple-system,'Segoe UI',sans-serif;
--ui:'Inter',-apple-system,'Segoe UI',Roboto,sans-serif;
```

Base: Inter 14px / 1.5, antialiased.

| Role | Face | Size | Weight | Tracking | Case |
|---|---|---|---|---|---|
| Hero headline | Overpass | 88px, lh 1 | **100** + one phrase at 600 | `-2px` | upper |
| Section headline | Overpass | 46px, lh 1 | 200 | `-1px` | upper |
| Band headline | Overpass | 54px | 200 + 700 phrase | `-1.5px` | upper |
| Tile title | Overpass | 28px, lh 1.05 | 300 | `-.5px` | upper, break onto 2 lines |
| Display numeral | Overpass | 34–44px | **200** | `-1px` | tabular-nums |
| VIN / ID | Overpass | 16px | 600 | `1.5px` | upper |
| Wordmark | Overpass | 18px | 300 | **`.5em`** | upper |
| Button | Overpass | 13px | 700 | `2px` | upper |
| Nav link | Overpass | 12px | 600 | `2px` | upper |
| Label / eyebrow | Overpass | 10–11px | 600 | **`3px`** | upper |
| Tag | Overpass | 10px | 700 | `2px` | upper |
| Body | Inter | 13–15px | 400 | normal | sentence |
| Sub / caption | Inter | 12px | 400 | normal | sentence |

- **Thin numerals are the tell.** Big figures are Overpass 200 — light and
  airy, the opposite of ZO-1's 600. Always `font-variant-numeric:tabular-nums`.
- Small text tracks wide (2–3px), large text tracks tight. Same law as ZO-1.
- Placeholders drop to Inter, sentence case, `#A1A1A1`.

---

## 4. Shape, depth, spacing

```css
--r-ctl:4px;   /* buttons, nav pills — nothing else */
/* everything else: 0 */
--shadow-float:0 10px 40px rgba(0,0,0,.18);   /* search bar only */
```

- **Controls are 56px tall** (Lotus), not 42px. Buttons `min-width:240px`.
- Page column **1240px**, side padding **40px**.
- Section rhythm is generous: 70px above a section head, 90px before a band.
- Grids use the **gutter-as-line** trick: `gap:2px` over a `--grey-2`
  background, tiles filled `--grey`. No borders on tiles.
- Shadow is reserved for the one genuinely floating element (search bar).
  Tiles lift by changing fill to white on hover, not by shadow.

---

## 5. Components

**Nav** — 64px, transparent over the black hero, white text. Wordmark hard left
with a yellow notched-square mark (`clip-path:polygon(0 0,100% 0,100% 62%,62% 100%,0 100%)`).
Links **centred** (Tesla), each a 4px pill that fills `rgba(255,255,255,.12)`
on hover/active. Location label hard right.

**Hero** — full-bleed `--black`, min-height ~780px, content **centred**
(Tesla): yellow eyebrow → 88px thin headline → Inter sub (520px max) → two
56px buttons side by side. A yellow diagonal **cut** sits bottom-right
(`clip-path:polygon(28% 0,100% 0,100% 100%,0 100%)`), with the SVG silhouette
crossing in front of it.

**Hero stat strip** — 86px black bar pinned to the hero's bottom edge, top
hairline at `.12`, cells centred with `.15` dividers (use `.stats>div` — a
descendant selector also hits the inner divs). Thin 34px numerals over 10px
labels.

**Buttons**
- Primary: yellow fill, black text; hover → white.
- Secondary on dark: `rgba(255,255,255,.14)` fill, `.35` border, white text;
  hover → white fill, black text.
- Solid black (on light): black fill, white text; hover → yellow, black text.

**Search bar** — square, white, `--shadow-float`, 56px input in Overpass
uppercase `2px`, black 160px button attached flush right (hover yellow). Sits
*below* the hero, not overlapping it — the stat strip owns that edge.

**Section head** — 11px tracked label above a 46px thin headline, left; a text
link right with a **2px yellow underline**.

**Board tile** — `--grey` fill, square, 28px padding, min-height ~236px.
Serial label top-left, tag top-right, title in 28px thin caps over two lines,
Inter description, numerals pinned to the bottom (`margin-top:auto`).
**State = a 3px × 56px rule on the tile's top-left edge**: grey idle, green
live, amber warn, red error. Hover fills white.

**Featured tile** — exactly one per grid may go solid yellow with all-black
content and a black rule. Use it for the board that matters most.

**Tag** — square, 22px tall, white fill (sits on grey), 10px/700/`2px`,
coloured text with a 6px **square** dot (not round — Lotus). Live dot blinks.

**Data table** — black 44px head row with 10px `3px`-tracked labels at `.8`;
76px rows divided by `--grey-2` hairlines; hover fills `--grey`. VIN in
Overpass 600, captions in Inter, value column in thin 34px numerals right-aligned.

**Progress bar** — 4px, `--grey-2` track, **black** fill (green when complete),
square ends. Target marker: 2×12px yellow with a 1px black outline.

**Campaign band** — full-bleed yellow, black wedge on the left
(`clip-path:polygon(0 0,100% 0,72% 100%,0 100%)`), copy starting ~28% in.
Headline left, three facts right over a black top rule.

**Footer** — black, tracked labels at `.6`, then the house credit.

**House credit** — unchanged from ZO-1: `Originated and developed in house at
Houston Cypress`, sentence case, 10.5px, bottom-right, its own line under the
footer, aligned to the 1240px column. On black use `rgba(255,255,255,.45)`.

---

## 6. Motion

ZO-1's easings carry over:

```css
cubic-bezier(.2,.8,.3,1)   /* entrances */
cubic-bezier(.3,.9,.3,1)   /* fills, panels */
```

- Hero headline, sub and buttons **rise** in sequence (`translateY(12px)`,
  .6s, 0 / .08s / .16s delays).
- Colour/fill changes `.15s`, tile hover `.2s`, progress fill `.7s`.
- `blink` 1.5s on live tag dots only.

```css
@keyframes rise {from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none}}
@keyframes blink{0%,100%{opacity:1} 50%{opacity:.25}}
```

---

## 7. Don't

- Pale yellow, yellow gradients, or yellow as a status colour.
- Rounded tiles, rounded tags, round status dots.
- Overpass for paragraphs, or Inter for headlines/numerals.
- Heavy (600+) numerals — they're thin in ZO-2.
- More than one yellow tile in a grid.
- Borders *and* fills on tiles — fill plus gutter-line only.
- Photography, gradients, glassmorphism, blur.
- The real Lotus roundel or wordmark — use the notched-square mark.

---

## 8. ZO-1 → ZO-2 at a glance

| | ZO-1 | ZO-2 |
|---|---|---|
| Faces | Inter only | Overpass voice + Inter reading |
| Big numbers | 600, tight | **200**, tight |
| Ink | `#171A20` | `#000` surfaces, `#171A20` text |
| Card | white, 18px radius, border | warm grey, **0px**, gutter-line |
| State | card border colour | 3px top rule + square tag |
| Accent | none (colour = state) | solid `#FDEF00` blocks |
| Controls | 42px, 4px | **56px**, 4px |
| Hero | left, 38px | centred, 88px thin |
| Column | 1180px | 1240px |

---

## 9. Starter block

```css
@import url('https://fonts.googleapis.com/css2?family=Overpass:wght@100;200;300;400;600;700&family=Inter:wght@400;500;600&display=swap');

:root{
  --black:#000; --night:#101724;
  --ink:#171A20; --ink-soft:#393C41; --ink-mute:#757575;
  --grey:#F2F1F0; --grey-2:#E3E3E3; --grey-3:#B8B8B8;
  --paper:#FFFFFF; --yellow:#FDEF00;
  --ok:#0F863F; --warn:#B07A00; --bad:#E25043; --info:#3E6AE1;
  --display:'Overpass',-apple-system,'Segoe UI',sans-serif;
  --ui:'Inter',-apple-system,'Segoe UI',Roboto,sans-serif;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:var(--ui);color:var(--ink);background:var(--paper);
  font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}

.label{font-family:var(--display);font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase}
.display{font-family:var(--display);font-weight:200;letter-spacing:-1px;text-transform:uppercase;line-height:1}
.num{font-family:var(--display);font-weight:200;letter-spacing:-1px;font-variant-numeric:tabular-nums;line-height:1}
.btn{height:56px;min-width:240px;padding:0 28px;border-radius:4px;font-family:var(--display);
  font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;transition:background .15s,color .15s}
.btn.y{background:var(--yellow);color:#000} .btn.y:hover{background:#fff}
.btn.k{background:#000;color:#fff}         .btn.k:hover{background:var(--yellow);color:#000}
.tag{display:inline-flex;align-items:center;gap:7px;height:22px;padding:0 9px;background:#fff;
  font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase}
.tag::before{content:"";width:6px;height:6px;background:currentColor}
```

---

*Derived 2026-11-07 from lotuscars.com's live CSS merged with ZO-1
(`C:\Users\ebocchini\zo-projects-theme.md`). Reference build:
`zo-tesla-x-lotus-mockup-v2.html`.*
