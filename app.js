{
const $ = id => document.getElementById(id);
const days = window.TRIP_DAYS, routes = window.TRIP_ROUTE, geo = window.TRIP_MAP;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const MEALS = { B: 'Breakfast', L: 'Lunch', D: 'Dinner' };
const meals = d => [...d.meals].map(m => MEALS[m]).join(', ');
// Label position for each place: dx, dy, text-anchor
const LABELS = {
  thessaloniki: ['Thessaloniki', 14, 36, 'start'], berea: ['Berea', 0, 42, 'middle'],
  kavala: ['Kavala', 18, 12, 'start'], philippi: ['Philippi', -4, -18, 'middle'],
  athens: ['Athens', 18, -8, 'start'], corinth: ['Corinth', -14, 34, 'middle'],
  mykonos: ['Mykonos', 0, -20, 'middle'], ephesus: ['Ephesus', 18, 4, 'start'],
  patmos: ['Patmos', -10, 38, 'end'], rhodes: ['Rhodes', 0, -24, 'middle'],
  crete: ['Crete', 0, 48, 'middle'], santorini: ['Santorini', 18, 8, 'start']
};

// During the trip, today's day on the traveler's own phone clock; otherwise -1
const now = new Date();
const today = now.getFullYear() === 2027 ? days.findIndex(d => d.date.endsWith(`, ${now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`)) : -1;
const when = i => `${i === today ? 'Today, day' : 'Day'} ${i + 1}, ${days[i].date}`;

/* Maps: every map shows the whole trip area */
// Places reached before day i
const seen = (k, i) => days.slice(0, i).some(d => d.places.includes(k));
const pin = (key, scale = 1, state = '') => {
  const [x, y] = geo.places[key], [name, dx, dy, anchor] = LABELS[key];
  return `<g class="pin ${state}" data-place="${key}" transform="translate(${x} ${y}) scale(${scale})"><circle r="9"/><text x="${dx}" y="${dy}" text-anchor="${anchor}">${name}</text></g>`;
};
const line = r => `<path class="route ${r.kind === 'land' ? 'land-r' : r.kind}" data-day="${r.day}" d="${r.d}"/>`;
$('map').innerHTML = `<defs><path id="land" d="${geo.land}"/><path id="borders" d="${geo.borders}"/></defs>
  <use href="#land" class="land"/><use href="#borders" class="borders"/>
  ${routes.map(line).join('')}${Object.keys(LABELS).map(k => pin(k)).join('')}`;

// A day's picture: its photo, or the whole trip area with the route up to that day
const art = (d, i) => {
  if (d.photo) return `<span class="pic"><img class="art" src="img/${d.photo}" alt="${d.alt}"></span>`;
  const lines = routes.filter(r => r.day <= i + 1).map(r => `<path class="route ${r.day === i + 1 ? 'now' : 'past'} ${r.kind}" d="${r.d}"/>`);
  const pins = Object.keys(LABELS).map(k => (d.places.includes(k) ? pin(k, 1.5, 'now') : pin(k, 1, seen(k, i) ? 'been' : '')));
  return `<span class="pic"><svg class="art" viewBox="90 25 850 900" aria-hidden="true"><use href="#land" class="land"/><use href="#borders" class="borders"/>${lines.join('')}${pins.join('')}</svg></span>`;
};

const arrow = '<svg class="go" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';
const book = '<svg class="book" viewBox="0 0 28 24" aria-hidden="true"><path d="M14 5C11 2.500 6.500 2 2 2.500V20c4.500-.5 9 0 12 2.500 3-2.500 7.500-3 12-2.500V2.500C21.500 2 17 2.500 14 5zM14 5v17.500M20 7v8M17.200 9.800h5.600"/></svg>';
const paulButtons = d => d.paul ? `<span class="paul-btns">${d.paul.map(k => `<button type="button" data-paul="${k}">${book}<span>See St. Paul in ${PAUL[k].name}</span>${arrow}</button>`).join('')}</span>` : '';

/* Timeline rail and cards */
$('rail').innerHTML = days.map((d, i) => `<button type="button" data-i="${i}"${i === today ? ' class="today"' : ''} aria-label="${when(i)}: ${d.title}"><b>${i + 1}</b>${i === today ? 'Today' : d.date.split(', ')[1]}</button>`).join('');
$('deck').innerHTML = days.map((d, i) => `<div class="card" data-i="${i}">${art(d, i)}<span class="txt"><span class="when">${when(i)}</span><span class="name">${d.title}</span><span class="short">${d.short}</span><span class="acts">${paulButtons(d)}<button type="button" class="open"><span>Read day ${i + 1}</span>${arrow}</button></span></span></div>`).join('');
document.querySelectorAll('.paddles').forEach(p => { p.innerHTML = `<button type="button" data-step="-1" aria-label="Previous day">${arrow.replace('go', 'go back')}</button><p id="where" aria-live="polite"></p><button type="button" id="read"></button><button type="button" data-step="1" aria-label="Next day">${arrow}</button>`; });
const paddles = [...document.querySelectorAll('[data-step]')];
document.documentElement.classList.toggle('on-trip', today >= 0);
const deck = $('deck'), rail = $('rail'), cards = [...deck.children], beads = [...rail.children];
let cur = -1;

const mark = i => {
  if (i === cur) return;
  cur = i;
  cards.forEach((c, n) => c.classList.toggle('on', n === i));
  beads.forEach((b, n) => {
    b.classList.toggle('done', n < i);
    n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
  });
  const b = beads[i];
  rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  $('read').textContent = days[i].paul ? 'Agenda and readings' : 'Agenda';
  $('where').innerHTML = `<b>Day ${i + 1}</b>${days[i].title}`;
  paddles.forEach(p => { p.disabled = !days[i + +p.dataset.step]; });
  document.querySelectorAll('#map .route').forEach(r => {
    const n = +r.dataset.day, now = n === i + 1;
    r.classList.toggle('past', n < i + 1);
    r.classList.toggle('now', now);
    if (now && !calm.matches && !r.classList.contains('air')) {
      const len = r.getTotalLength();
      r.animate([{ strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 }], { duration: 900, easing: 'ease-out' });
    }
  });
  document.querySelectorAll('#map .pin').forEach(p => {
    const now = days[i].places.includes(p.dataset.place);
    p.classList.toggle('now', now);
    p.classList.toggle('been', !now && seen(p.dataset.place, i));
  });
};
const go = (i, smooth = true) => {
  i = Math.max(0, Math.min(days.length - 1, i));
  const c = cards[i];
  deck.scrollTo({ left: c.offsetLeft - (deck.clientWidth - c.offsetWidth) / 2, behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
};
const nearest = () => {
  const mid = deck.scrollLeft + deck.clientWidth / 2;
  let best = 0, gap = Infinity;
  cards.forEach((c, i) => { const g = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (g < gap) { gap = g; best = i; } });
  return best;
};
deck.addEventListener('scroll', () => requestAnimationFrame(() => mark(nearest())), { passive: true });
addEventListener('resize', () => go(cur, false));
$('read').onclick = () => { location.hash = `day-${cur + 1}`; };
// Swiping the map also changes the day
let mx = 0, my = 0;
$('map').addEventListener('touchstart', e => { mx = e.touches[0].clientX; my = e.touches[0].clientY; }, { passive: true });
$('map').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - mx, dy = e.changedTouches[0].clientY - my;
  if (e.touches.length === 0 && Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
}, { passive: true });
rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
paddles.forEach(p => { p.onclick = () => go(cur + +p.dataset.step); });
deck.addEventListener('keydown', e => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (step) { e.preventDefault(); go(cur + step); }
});
deck.addEventListener('click', e => {
  const p = e.target.closest('[data-paul]'), c = e.target.closest('.card');
  if (p) location.hash = `st-paul-${p.dataset.paul}`;
  else if (c) location.hash = `day-${+c.dataset.i + 1}`;
});

/* The opened day. The address (#day-4) drives it, so a day can be linked and Back closes it. */
const dlg = $('day');
let shown = -1;
let tab = 'agenda';
// Phones show the agenda and the readings as two tabs; computers show the agenda with St. Paul buttons
const showTab = t => {
  tab = t;
  const has = !!days[shown].paul;
  $('day-body').dataset.tab = has ? t : 'agenda';
  $('day-body').querySelectorAll('[data-tab-to]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tabTo === (has ? t : 'agenda')));
};
const setHash = h => { try { history.replaceState(null, '', h); } catch { location.hash = h; } };
const fill = i => {
  const d = days[i];
  shown = i;
  $('day-art').innerHTML = art(d, i);
  const facts = [['Mass', d.mass], ['Meals', meals(d)], ['Overnight', d.overnight]].filter(f => f[1]);
  $('day-body').innerHTML = `<div class="when">${when(i)}</div><h2 id="day-t">${d.title}</h2>${paulButtons(d)}
    ${d.paul ? '<div class="tabs"><button type="button" data-tab-to="agenda">Agenda</button><button type="button" data-tab-to="readings">Readings</button></div>' : ''}
    <div class="agenda"><ol class="steps">${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${PAUL_NONE[i + 1] ? `<p class="none">${PAUL_NONE[i + 1]}</p>` : ''}<p class="fine">Itinerary is subject to change, and Mass locations are tentative.</p></div>
    ${d.paul ? `<div class="readings">${d.readings ? `<div class="listed"><h3>In the trip brochure</h3>${d.readings.map(source).join('')}</div>` : ''}${d.paul.map(k => `<h2>St. Paul in ${PAUL[k].name}</h2>${paulNotes(k)}`).join('')}</div>` : ''}`;
  showTab(tab);
  $('day-scroll').scrollTop = 0;
  $('d-prev').disabled = i === 0;
  $('d-next').disabled = i === days.length - 1;
};
const open = i => {
  const fresh = !dlg.open;
  if (fresh) tab = 'agenda';
  if (!fresh && shown === i) return;
  go(i, false);
  fill(i);
  if (!fresh) return;
  const from = cards[i].getBoundingClientRect();
  dlg.showModal();
  document.documentElement.style.overflow = 'hidden';
  if (calm.matches) return;
  const to = dlg.getBoundingClientRect();
  const x = from.left + from.width / 2 - to.left - to.width / 2, y = from.top + from.height / 2 - to.top - to.height / 2;
  dlg.animate([{ transform: `translate(${x}px,${y}px) scale(${from.width / to.width},${from.height / to.height})`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
};
const turn = step => {
  const i = shown + step;
  if (i < 0 || i >= days.length) return;
  setHash(`#day-${i + 1}`);
  open(i);
  if (!calm.matches) $('day-scroll').animate([{ transform: `translateX(${step * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' });
};

/* St. Paul at a stop. Opens over the card or the opened day; every line shows its source. */
const pdlg = $('paul');
const source = s => /\d/.test(s)
  ? `<a class="src" target="_blank" rel="noopener" href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(s)}&version=NABRE">Read ${s.replace('-', '–')}${arrow}</a>`
  : `<span class="src ${s.toLowerCase()}">${s === 'Historians' ? 'Historians piece together' : s}</span>`;
const block = (title, rows) => rows ? `<h3>${title}</h3><ul>${rows.map(([t, s]) => `<li>${t} ${source(s)}</li>`).join('')}</ul>` : '';
const paulNotes = k => {
  const p = PAUL[k];
  return `${p.ancient ? `<p class="ancient">Ancient name: ${p.ancient}</p>` : ''}
    <p class="trip">${p.journey}</p>
    ${block('What he did here', p.did)}${block('How he got here', p.came)}${block('Good to know', p.know)}
    <p class="key">Tap a blue link to read the New Testament passage. Gray labels mark what historians piece together or what tradition holds. Dates are approximate.</p>`;
};
const openPaul = k => {
  $('paul-body').innerHTML = `<h2 id="paul-t">St. Paul in ${PAUL[k].name}</h2>${paulNotes(k)}`;
  if (!pdlg.open) pdlg.showModal();
  $('paul-scroll').scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  if (!calm.matches) pdlg.animate([{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'ease-out' });
};
pdlg.addEventListener('close', () => {
  if (!dlg.open) document.documentElement.style.overflow = '';
  if (/^#st-paul-/.test(location.hash)) setHash(dlg.open ? `#day-${shown + 1}` : '#itinerary');
});
$('p-close').onclick = () => pdlg.close();
pdlg.addEventListener('click', e => { if (e.target === pdlg) pdlg.close(); });
$('day-body').addEventListener('click', e => {
  const t = e.target.closest('[data-tab-to]');
  if (t) { showTab(t.dataset.tabTo); return; }
  const p = e.target.closest('[data-paul]'); if (p) location.hash = `st-paul-${p.dataset.paul}`; });
const route = () => {
  const k = (location.hash.match(/^#st-paul-(\w+)$/) || [])[1];
  if (k && Object.hasOwn(PAUL, k)) return openPaul(k);
  if (pdlg.open) pdlg.close();
  const m = location.hash.match(/^#day-(\d+)$/), i = m ? m[1] - 1 : -1;
  if (days[i]) open(i);
  else if (dlg.open) dlg.close();
};
dlg.addEventListener('close', () => {
  document.documentElement.style.overflow = '';
  if (/^#day-/.test(location.hash)) setHash('#itinerary');
  cards[shown].querySelector('.open').focus({ preventScroll: true });
});
$('d-close').onclick = () => dlg.close();
$('d-prev').onclick = () => turn(-1);
$('d-next').onclick = () => turn(1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
let sx = 0, sy = 0;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
dlg.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) turn(dx < 0 ? 1 : -1);
}, { passive: true });
addEventListener('hashchange', route);
const start = Math.max(0, today);
mark(start);
go(start, false);
route();
}
