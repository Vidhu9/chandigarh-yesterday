/* Signboard look (see board.css). Preview only with ?board: index.html decides
   (BOARD_LIVE in its <head>) and adds the html.board class and stylesheet.
   This file only dresses the page; the map, eras, slider, villages and photos
   are all run by index.html and photos/photos.js. */
(function () {
  if (!document.documentElement.classList.contains("board")) return;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };

  /* Station board, set out like the one on Chandigarh Junction's platform:
     Hindi, then Punjabi and English, then the height above sea level. The figure
     is the one painted on that board (photo on Wikimedia Commons, 2019:
     File:Chandigarh junction.jpg) and given on the station's Wikipedia page. */
  const h1 = document.querySelector(".panel-header h1"), header = $("panelHeader");
  const hand = el("img"); hand.src = "board/open-hand.svg"; hand.alt = "";
  const hindi = el("p", "cy-hindi", "चण्डीगढ़"); hindi.lang = "hi";
  const punjabi = el("p", "cy-punjabi", "ਚੰਡੀਗੜ੍ਹ"); punjabi.lang = "pa";
  const line = el("div", "cy-line"), msl = el("p", "cy-msl", '<span lang="hi">समुद्र तल से ऊँचाई</span> 330.77 <span lang="hi">मी.</span> above MSL');
  [hindi, punjabi, msl].forEach(n => n.setAttribute("aria-hidden", "true"));
  line.append(punjabi, h1);
  header.prepend(hand, hindi);
  header.append(line, msl);
  const posts = el("div", "cy-posts"); posts.setAttribute("aria-hidden", "true"); map.getPane("mapPane").append(posts);
  /* The posts stand under the pins and cards, so they live in the moving map
     pane and are put back in place as it moves. */
  const stand = () => L.DomUtil.setPosition(posts, map.containerPointToLayerPoint([0, 0]));
  map.on("move zoom viewreset resize", stand); stand();

  /* The panel button says what it opens. */
  const toggle = $("panelToggle");
  const relabel = () => {
    const want = $("panel").classList.contains("collapsed") ? "Guide" : "Close";
    if (toggle.textContent !== want) toggle.textContent = want;
  };
  relabel();
  new MutationObserver(relabel).observe(toggle, { childList: true });

  /* The guide opens with the year you are looking at. */
  const label = document.querySelector("#panelBody > .section-label");
  const year = el("h2", "cy-year"); label.replaceWith(year);

  /* The road: each era at its true distance in years, kerb painted by decade.
     The year is when the map was surveyed or the photo taken. */
  const START = 1914, END = new Date().getFullYear();
  const SURVEYED = { "soi-1915": 1914, "soi-1960": 1951, "ams-1955": 1955, "soi-1975": 1968, "hexagon-1975": 1975, "soi-2005": 2006, none: END };
  const road = $("yearButtons");
  const kerb = el("div", "cy-kerb"); kerb.setAttribute("aria-hidden", "true"); road.after(kerb);
  function layRoad() {
    const btns = [...road.children], w = window.innerWidth;
    kerb.hidden = !btns.length;
    if (!btns.length) return;
    const side = w > 560 ? Math.max(48, w * .05) : 34;
    const x = y => side + (w - 2 * side) * (y - START) / (END - START);
    const gap = w > 560 ? 80 : 54;              // labels never touch, even two eras close in time
    let last = -Infinity;
    btns.forEach(b => { last = Math.max(x(SURVEYED[b.dataset.id] ?? END), last + gap); b.style.left = last + "px"; });
    kerb.innerHTML = "";
    for (let d = 1900; d < END + 20; d += 20) {
      const i = el("i"); i.style.left = x(d) + "px"; i.style.width = x(d + 10) - x(d) + "px"; kerb.append(i);
    }
  }
  function nameYear() { const on = road.querySelector('[aria-pressed="true"]'); year.textContent = on ? on.textContent : "Today"; }
  new MutationObserver(() => { layRoad(); nameYear(); }).observe(road, { childList: true });
  new MutationObserver(nameYear).observe(road, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  window.addEventListener("resize", layRoad);
  layRoad(); nameYear();

  /* The handle on the signpost: Chandigarh's city-plan manhole cover. */
  const cover = el("img"); cover.src = "board/manhole.svg"; cover.alt = ""; cover.draggable = false;
  $("swipeHandle").replaceChildren(cover);

  /* What's on the map, and the key to the village dots with the chair beside it. */
  $("toggleVillages").parentElement.classList.add("cy-show");
  $("toggleVillages").parentElement.previousElementSibling.textContent = "On the map";
  $("villageLegend").innerHTML =
    '<span class="cy-key"><span class="village-dot is-standing" aria-hidden="true"></span>Still standing</span>' +
    '<span class="cy-key"><span class="village-dot is-lost" aria-hidden="true"></span>Lost to the city</span>' +
    '<span class="legend-hint">Tap a dot for its story.</span>' +
    '<img class="cy-chair" src="look/chair.png" alt="">';

  /* The title board is taller than the old header. A card that would open under
     it opens beside it, or on a narrow tablet, below it. */
  const pan = L.Popup.prototype._adjustPan;
  L.Popup.prototype._adjustPan = function () {
    const own = this.options.autoPanPaddingTopLeft, p = own && L.point(own);
    const edge = header.getBoundingClientRect().right + 16, w = this._container.offsetWidth;
    const under = this._map.latLngToContainerPoint(this._latlng).x - w / 2 < edge;
    if (p && under && window.innerWidth > 560)
      this.options.autoPanPaddingTopLeft = edge + w + 16 < window.innerWidth ? [edge, p.y] : [p.x, Math.max(p.y, 168)];
    try { return pan.apply(this, arguments); } finally { this.options.autoPanPaddingTopLeft = own; }
  };

  /* Credits: who inspired it, what it is, then the sources fold. The chair
     photo's CC BY 4.0 licence needs its line here; keep it. */
  const credit = $("credit"), layerCredits = $("layerCredits"), links = $("links");
  credit.querySelector("p:not([id])").className = "cy-inspired";
  credit.append(el("p", "cy-about", "An independent history project that maps the villages and fields that became Chandigarh, using old survey maps. It is not affiliated with the Chandigarh Administration."));
  const fold = el("details", "cy-credits", '<summary>Sources and credits</summary><div class="cy-credits-body"></div>');
  fold.id = "cyCredits";
  const body = fold.lastElementChild;
  body.append(links.previousElementSibling, links, layerCredits, el("p", "cy-photo-credits",
    'Chair photo: Pedja Hadži-Manović, P! Galerie, <a href="https://commons.wikimedia.org/wiki/File:Office_chair_by_Pierre_Jeanneret_(PJ-SI-28-A),_P!_Galerie.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, ' +
    '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, background removed. Open Hand and manhole cover drawings: our own.'));
  credit.append(fold);

  const head = (tag, props) => document.head.append(Object.assign(document.createElement(tag), props));
  head("link", { rel: "icon", type: "image/svg+xml", href: "look/favicon.svg" });
  head("link", { rel: "apple-touch-icon", href: "look/apple-touch-icon.png" });
  head("meta", { name: "theme-color", content: "#efae1f" });
})();
