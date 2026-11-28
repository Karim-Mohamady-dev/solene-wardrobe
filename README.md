# Solène Wardrobe — Resort 2027 Lookbook

An **original rebuild** from the frames of the SmartDuke Technologies Facebook reel
“A Wardrobe” (Solène Wardrobe, studio.smartduke.com/templates/solene-wardrobe).
No source code from the seller was used or copied — the layout, copy and all code
were written from scratch from what the reel shows. Note honestly: the reel was
watched in Facebook's reel viewer; the rebuild interprets those frames, it is not
a frame-by-frame copy of the paid template.

## What it is

A cream/beige fashion lookbook for “Resort 2027” with five looks:

| # | Set | Price | Colour |
|---|-----|-------|--------|
| 01 | The Sand set | $630 | SAND |
| 02 | The Sky set | $590 | SKY |
| 03 | The Butter set | $580 | BUTTER |
| 04 | The Ink set | $690 | INK |
| 05 | The Terracotta set | $610 | TERRACOTTA |

Each set has 3 pieces. Prices for Sky ($590) and the Butter/Ink/Terracotta sets
are invented demo prices in the spirit of the reel (only “The Sand set — $630 ·
3 PIECES” and “The Sky set” were named/shown in the reel).

## Key interaction

Clicking a look (in the picker, the colour cards, or the lookbook grid) makes the
pieces **fly onto the model**: three labelled piece chips animate in from
different directions, staggered, while the SVG model figure is dressed piece by
piece (blazer → bottom → top) with a visible “Dressing… n / 3” progress bar.
Clicking a colour card (BUTTER / INK / SAND / TERRACOTTA / SKY) recolors the
outfit on the model live and switches to the matching set, updating its name
and price.

## Features

- React + TypeScript + Vite + Tailwind v4, bilingual EN/AR with full RTL and a
  saved language preference (localStorage).
- Header with brand, lookbook links, language toggle and bag with live count.
- Bag drawer with quantities, remove, subtotal, and a validated demo checkout
  (name + email validation) that returns a demo order number — no payment.
- Bag, selected look, colour and favourites persist in localStorage.
- Lookbook grid of all 5 looks (clickable), Resort 2027 story section, and a
  newsletter signup with email validation.
- CSS/SVG visuals only — no external photos. Phosphor icons.

## Run

```bash
npm install
npm run build
```

Local build + verification only. Not pushed to GitHub, not deployed to Vercel.
