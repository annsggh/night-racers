# Curious Fox Racing (Гонки Curious Fox)

A free arcade night street racing game that teaches English along the way. Race through five cities (Neon City, desert Mirage, rainy Harbor Bay, snowy Frost Hills, smoky Rust District), smash rivals with nitro, and learn real English phrases from the story: tap any word to hear it, listen to spoken dialogue, and take the Racer's Dictionary quiz for garage stars. Radio host: Curious Fox.

**Play:** https://annsggh.github.io/night-racers/

Plain HTML5 + JavaScript, everything drawn in code, installable as an app (PWA), works offline. Menus and hints in English, Russian, Spanish, French, German, Italian and Chinese (pick at the bottom of the menu). Translations for the new languages live in `js/lang/<code>.js`, keyed by the English text; anything missing shows in English.

## Weekly updates
Add cars, tracks, chapters and dictionary phrases in `js/content.js`, bump `VERSION` there and `CACHE` in `sw.js`, then commit.

Progress lives in localStorage under `night-race-save-v1`: never rename that key or clear storage in an update, and keep `start_url`/`scope` and the repo URL as they are, or installed apps lose their progress.

---
Гонки Curious Fox: бесплатная гонка, которая учит английскому. Русский язык включается кнопкой в меню.
