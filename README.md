# Beauty Krijimi

Website for a beauty salon in Shkodër, Albania. Concept project, built with plain HTML, CSS and JavaScript.

**Live demo:** https://beauty-krijimi.vercel.app

![Homepage with the shade picker](docs/home.webp)

The salon is known for balayage, so the homepage starts with the hair colour. You pick one of six shades, the photo changes, and the strands in the background (drawn on canvas) take the new colour.

## Features

- Shade picker with a canvas hair animation
- Add several services and send them as one WhatsApp booking
- Time slots that skip the lunch break and closed days
- Gift card with a live preview
- Albanian, Italian and English
- Works on phones, by keyboard and with reduced motion turned on

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Structure

```
index.html       content (Albanian, with English in data-en)
css/style.css    layout and colours
js/config.js     phone number, opening hours and the six shades
js/main.js       shade picker, canvas, booking, gift card
js/it.js         Italian texts
```

To add a shade, put a photo in `images/` and a new entry in `js/config.js`.

Add `?lang=it` or `?lang=en` to the address to open the site in that language.

Fonts: Marcellus and Instrument Sans.
