# ResCALC

A resistor value calculator that uses the 4-band colour code. Pick the colour of each band and it works out the resistance and tolerance.

## Why this exists

I made ResCALC overnight after a 100-level physics practical class. We were reading resistor values and most of my mates could not read the colour bands, so I built this for easy reading before the next class. It started as a joke and a quick fix. This version keeps that idea and makes it presentable.

## How it works

- Pick a colour for the 1st, 2nd and 3rd bands. Pick a colour for the 4th band if you want the tolerance as well.
- The 1st and 2nd bands are the first two digits. The 3rd band is the multiplier. The 4th band is the tolerance.
- Press Calculate to see the result. It is shown in ohms, kiloohms, megaohms or gigaohms, with the tolerance when the 4th band is set.
- If the first three bands are not set, the app shows an alert asking you to set them.
- The resistor drawing on the page updates its bands to the colours you pick.
- The page also has a colour code reference table, so you can check a reading while you learn the code.

## Colour code

- Digits: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Gray 8, White 9
- Multipliers: Black times 1, Brown times 10, Red times 100, Orange times 1,000, Yellow times 10,000, Green times 100,000, Blue times 1,000,000, Violet times 10,000,000, Gray times 100,000,000, White times 1,000,000,000, Gold times 0.1, Silver times 0.01
- Tolerances: Brown 1%, Red 2%, Green 0.5%, Blue 0.25%, Violet 0.1%, Gray 0.05%, Gold 5%, Silver 10%, no band 20%

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- No framework, no build step and no backend

## Run it locally

There is no install step. Open `index.html` in a browser, or serve the folder with any static server. For example:

```bash
python3 -m http.server
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Known limits

- `resImg.PNG` is not used by any page. Two phone screenshots from January 2023 are also in the repo.
- No live site link is set on the repo and there are no tests.
- The background image `23324.jpg` is still in the repo but the page no longer uses it as a background.

## What changed in this redesign

- Clean layout with a solid background, a clear header, band pickers on one side and the resistor and result on the other.
- All ten digit colours are now offered for bands 1 and 2, including Gray and White.
- The multiplier now offers Gold times 0.1 and Silver times 0.01 as well as White times 1,000,000,000.
- The 4th band now offers a "No band" choice for 20% tolerance.
- Results without a 4th band now use the same ohms, kiloohms, megaohms and gigaohms formatting as results with a tolerance.
- The malformed refresh meta tag is removed, the `%PUBLIC_URL%` icon links are fixed and `manifest.json` now names the app ResCALC.
