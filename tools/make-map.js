// Draws map.js (coastlines, borders, and city positions) for a trip.
// Setup, in a folder outside this one: npm i world-atlas topojson-client d3-geo
// Run from that folder: NODE_PATH=node_modules node <site>/tools/make-map.js <site>/map.js
// Coastlines: Natural Earth 1:10m, public domain.
const fs = require('fs');
const topo = require('world-atlas/countries-10m.json');
const { feature, mesh } = require('topojson-client');
const { geoMercator, geoPath } = require('d3-geo');

// ---- Change these for a new trip ----
// The trip area: west and east edges, and the north edge, in degrees. It is drawn 1000 units wide.
const WEST = 20.6, EAST = 30.0, NORTH = 41.6;
// Every country that shows in the area or near its edges, as world-atlas spells it
const COUNTRIES = ['Greece', 'Turkey', 'Albania', 'Macedonia', 'Bulgaria', 'Serbia', 'Kosovo', 'Romania', 'Montenegro', 'Italy',
  'Croatia', 'Bosnia and Herz.', 'Cyprus', 'N. Cyprus', 'Ukraine', 'Moldova', 'Syria', 'Lebanon', 'Malta', 'Slovenia', 'Iraq'];
// [longitude, latitude]
const PLACES = {
  thessaloniki: [22.944, 40.632], berea: [22.202, 40.524], kavala: [24.402, 40.937], philippi: [24.286, 41.013],
  athens: [23.728, 37.984], piraeus: [23.637, 37.943], corinth: [22.879, 37.906], mykonos: [25.328, 37.446],
  ephesus: [27.342, 37.941], kusadasi: [27.257, 37.862], patmos: [26.546, 37.324], rhodes: [28.227, 36.451],
  lindos: [28.088, 36.092], crete: [25.144, 35.345], santorini: [25.43, 36.42]
};
// Land drawn past the edges, so wide and tall screens never show a cut-off coast: [left, top], [right, bottom]
const EXTENT = [[-950, -420], [1950, 1170]];
// -------------------------------------

const projection = geoMercator().scale(1000 / ((EAST - WEST) * Math.PI / 180)).translate([0, 0]).center([0, 0]);
projection.translate([-projection([WEST, 0])[0], -projection([0, NORTH])[1]]).clipExtent(EXTENT);
const path = geoPath(projection);
const round = d => (d || '').replace(/(\d+\.\d+)/g, n => (+n).toFixed(1));
const all = topo.objects.countries.geometries;
const names = new Set(all.map(c => c.properties.name));
COUNTRIES.filter(c => !names.has(c)).forEach(c => console.error(`Not in world-atlas, check the spelling: ${c}`));
const geometries = all.filter(c => COUNTRIES.includes(c.properties.name));
const land = geometries.map(c => round(path(feature(topo, c)))).join('');
const borders = round(path(mesh(topo, { type: 'GeometryCollection', geometries }, (a, b) => a !== b)));
const places = Object.fromEntries(Object.entries(PLACES).map(([k, p]) => [k, projection(p).map(v => +v.toFixed(1))]));
fs.writeFileSync(process.argv[2], `// Coastlines: Natural Earth 1:10m (public domain), Mercator projection.\nwindow.TRIP_MAP = ${JSON.stringify({ land, borders, places })};\n`);
console.log(places);
