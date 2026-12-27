# footsteps2027

Daily guide for "In the Footsteps of St. Paul", May 19 to 29, 2027. During the trip it opens on the current day.

Live at https://carlsgt.github.io/footsteps2027/

Plain HTML, CSS, and JavaScript with no build step. After changing a `.css` or `.js` file, run `sh stamp.sh` before committing, so phones load the new version. Open `index.html` in a browser.

- `trip.js`: the itinerary text, photos, and route lines. Edit this to change a day.
- `paul.js`: the St. Paul notes for each stop, each line with its source.
- `index.html`: the page shell.
- `style.css`, `app.js`: look and behavior.
- `map.js`: coastline data from Natural Earth (public domain).
- `tools/make-map.js`: draws `map.js` for a trip area.
- `img/`: photos from the tour brochure.
- `fonts/`: Inter (SIL Open Font License), used where the device has no Apple system font.

Link straight to a day with `#day-4`.
