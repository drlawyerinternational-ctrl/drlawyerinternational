/* Inline slippy-map tiles; map centre identifies the building, not a verified office.
   Coordinates: https://mapcarta.com/W995060605
   Tile usage: https://operations.osmfoundation.org/policies/tiles/ */
(() => {
  'use strict';
  const section = document.getElementById('ubicacion');
  const map = document.getElementById('location-map');
  if (!section || !map) return;
  const layer = map.querySelector('.location-tiles');
  const marker = map.querySelector('.location-marker');
  const status = map.querySelector('.location-state');
  const retry = status.querySelector('button');
  const message = status.querySelector('span');
  const buttons = [...map.querySelectorAll('[data-zoom]')];
  const lat = 25.766, lon = -80.19247, TILE = 256;
  let zoom = 17, shown = false, raf = 0, active = new Map();
  const project = z => {
    const size = TILE * 2 ** z;
    const rad = lat * Math.PI / 180;
    return [(lon + 180) / 360 * size, (1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2 * size];
  };
  function translate() {
    const en = document.documentElement.lang.startsWith('en');
    section.querySelectorAll('[data-loc-es]').forEach(el => {
      el.textContent = en ? el.dataset.locEn : el.dataset.locEs;
    });
    map.setAttribute('aria-label', en ? 'Map of 830 Brickell Plaza, Miami' : 'Mapa de 830 Brickell Plaza, Miami');
    map.querySelector('.location-zoom').setAttribute('aria-label', en ? 'Zoom' : 'Ampliación');
    map.querySelector('.location-attribution').textContent = en ? '© OpenStreetMap contributors' : '© Colaboradores de OpenStreetMap';
    buttons[0].setAttribute('aria-label', en ? 'Zoom in' : 'Acercar');
    buttons[1].setAttribute('aria-label', en ? 'Zoom out' : 'Alejar');
  }
  function updateStatus() {
    if (!active.size) return;
    const records = [...active.values()];
    const loaded = records.filter(t => t.state === 'loaded').length;
    const failed = records.filter(t => t.state === 'error').length;
    marker.hidden = !loaded;
    status.hidden = loaded === records.length;
    message.hidden = !!loaded;
    retry.hidden = !failed;
    if (failed && loaded + failed === records.length && !loaded) message.hidden = true;
    // Partial failures get a small retry control instead of obscuring the whole map.
    if (loaded && !failed) status.hidden = true;
    if (failed) { status.hidden = false; message.hidden = true; }
  }
  function render() {
    raf = 0;
    const w = map.clientWidth, h = map.clientHeight;
    if (!shown || !w || !h) return;
    const [cx, cy] = project(zoom);
    const left = cx - w / 2, top = cy - h / 2;
    const desired = new Map(), n = 2 ** zoom;
    const changes = [];
    for (let y = Math.floor(top / TILE); y <= Math.floor((top + h - 0.01) / TILE); y++) {
      for (let x = Math.floor(left / TILE); x <= Math.floor((left + w - 0.01) / TILE); x++) {
        if (y < 0 || y >= n) continue;
        const wx = (x % n + n) % n, key = zoom + '/' + wx + '/' + y;
        let tile = active.get(key);
        if (!tile) {
          const img = document.createElement('img');
          img.alt = ''; img.draggable = false; img.decoding = 'async';
          img.referrerPolicy = 'strict-origin-when-cross-origin';
          tile = {img, state:'pending', url:map.dataset.tileUrl.replace('{z}',zoom).replace('{x}',wx).replace('{y}',y)};
          img.onload = () => { tile.state = 'loaded'; updateStatus(); };
          img.onerror = () => { tile.state = 'error'; updateStatus(); };
          changes.push(tile);
        }
        const px = x * TILE - left, py = y * TILE - top;
        tile.img.style.left = px + 'px'; tile.img.style.top = py + 'px';
        desired.set(key, tile);
      }
    }
    for (const [key,tile] of active) if (!desired.has(key)) tile.img.remove();
    active = desired;
    for (const tile of changes) { layer.append(tile.img); tile.img.src = tile.url; }
    buttons[0].disabled = zoom >= 19;
    buttons[1].disabled = zoom <= 14;
    message.hidden = false; status.hidden = false;
    updateStatus();
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(render); }
  buttons.forEach(btn => btn.addEventListener('click', () => {
    zoom = Math.max(14, Math.min(19, zoom + Number(btn.dataset.zoom)));
    schedule();
  }));
  retry.addEventListener('click', () => {
    for (const [key,tile] of active) if (tile.state==='error') {
      tile.img.remove(); active.delete(key);
    }
    schedule();
  });
  new MutationObserver(translate).observe(document.documentElement,{attributeFilter:['lang']});
  translate();
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { shown = true; io.disconnect(); schedule(); }
    });
    io.observe(map);
  } else { shown = true; schedule(); }
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(map);
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
})();
