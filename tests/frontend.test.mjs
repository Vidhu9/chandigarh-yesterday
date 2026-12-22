// Frontend checks for index.html, run headless in jsdom (no real browser needed).
//   npm install && npm test
// Serves the repo over a local HTTP server, swaps the unpkg Leaflet for the
// npm copy, and stubs fetch/matchMedia, which jsdom lacks.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { JSDOM, ResourceLoader, VirtualConsole } from "jsdom";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEAFLET = path.join(ROOT, "node_modules/leaflet/dist/leaflet.js");

// fixture: which eras "exist" is controlled per scenario
function server(eras) {
  return http.createServer((req, res) => {
    const u = new URL(req.url, "http://x");
    const m = u.pathname.match(/^\/tiles\/([^/]+)\/meta\.json$/);
    if (m) {
      if (!eras[m[1]]) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify(eras[m[1]]));
    }
    if (u.pathname.startsWith("/tiles/")) { res.writeHead(404); return res.end(); }
    const f = path.join(ROOT, u.pathname === "/" ? "index.html" : u.pathname);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200); fs.createReadStream(f).pipe(res);
  });
}

class Loader extends ResourceLoader {
  fetch(url, opts) {
    if (url.includes("leaflet") && url.endsWith(".js")) return Promise.resolve(fs.readFileSync(LEAFLET));
    if (url.startsWith("http://127.0.0.1")) return super.fetch(url, opts);
    return Promise.resolve(Buffer.from(""));          // fonts, css, tiles from the internet
  }
}

async function open(eras, query = "", width = 1280) {
  const srv = server(eras);
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const logs = [];
  const vc = new VirtualConsole();
  ["log", "info", "warn", "error"].forEach(k => vc.on(k, (...a) => logs.push([k, a.join(" ")])));
  vc.on("jsdomError", e => logs.push(["jsdomError", String(e.message)]));
  const dom = await JSDOM.fromURL(base + "index.html" + query, {
    runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.fetch = (u, o) => fetch(new URL(u, w.location.href), o);
      w.innerWidth = width;
      w.matchMedia = q => ({ matches: /max-width:\s*(\d+)px/.test(q) && width <= +q.match(/(\d+)px/)[1],
                             addEventListener() {}, removeEventListener() {} });
    }
  });
  await new Promise(r => dom.window.addEventListener("load", r));
  await new Promise(r => setTimeout(r, 300));            // meta.json fetches settle
  return { dom, w: dom.window, d: dom.window.document, logs, close: () => { dom.window.close(); srv.close(); } };
}

const SOI = { id: "soi-1915", minzoom: 10, maxzoom: 16, format: "webp",
              bounds: [76.65, 30.62, 76.95, 30.82], credit: "SoI credit line" };
const AMS = { id: "ams-1955", minzoom: 9, maxzoom: 14, format: "webp",
              bounds: [76.65, 30.62, 76.95, 30.82], credit: "AMS credit line" };
const buttons = d => [...d.querySelectorAll("#yearButtons .year-btn")].map(b => b.textContent);
const pressed = d => d.querySelector('#yearButtons [aria-pressed="true"]')?.textContent;
const overlays = w => { const out = []; w.eval("map").eachLayer(l => { if (l._url?.startsWith("tiles/")) out.push(l); }); return out; };
let n = 0; const ok = msg => console.log(`ok ${++n} - ${msg}`);

// 1. Public site, no tiles built yet
{
  const t = await open({});
  assert.deepEqual(buttons(t.d), []); ok("no timeline when no era is built");
    assert.equal(t.d.getElementById("compareSection").hidden, true); assert.equal(t.d.getElementById("swipe").hidden, true); ok("compare controls hidden with no overlay");
  assert.equal(t.d.getElementById("tileHint").classList.contains("visible"), false); ok("no dev banner for visitors");
  assert.equal(t.d.getElementById("toggleVillages").hidden, false);
  assert.equal(t.d.querySelectorAll(".leaflet-marker-icon .village-dot").length, 35); ok("visitors see the 35 verified villages");
  assert.equal(t.d.getElementById("villageLegend").hidden, false); ok("village legend shows");
  {
    const V = t.w.eval("VILLAGES");
    assert.ok(V.filter(v => v.verified).every(v => v.lat && v.lng && v.story && v.source && ["lost", "standing"].includes(v.fate)));
    ok("every verified village has a spot, story, source and fate");
    assert.equal(t.d.querySelectorAll(".leaflet-marker-icon[title^='Bara Raipur']").length, 0); ok("unverified villages not shown publicly");
    t.d.querySelector(".leaflet-marker-icon[title='Burail']").click();
    const pop = t.d.querySelector(".leaflet-popup-content").textContent;
    assert.match(pop, /Burail/); assert.match(pop, /Still standing/); assert.match(pop, /Source:/); ok("village popup shows fate and source");
    assert.ok(t.d.body.classList.contains("popup-open")); ok("divider steps aside while a story is open");
    t.w.eval("map").closePopup();
    assert.ok(!t.d.body.classList.contains("popup-open"));
  }
  assert.equal(t.d.getElementById("layerCredits").hidden, true);
  assert.ok(!t.logs.some(([k]) => k === "jsdomError"), JSON.stringify(t.logs));  ok("no script errors");
  t.close();
}
// 2. Dev mode, no tiles
{
  const t = await open({}, "?dev");
  assert.ok(t.d.getElementById("tileHint").classList.contains("visible")); ok("dev banner shows with ?dev");
  assert.match(t.d.getElementById("hintText").textContent, /soi-1915, ams-1955/);
  assert.equal(t.d.getElementById("toggleVillages").hidden, false);
  assert.equal(t.d.querySelectorAll(".leaflet-marker-icon .village-dot").length, 47); ok("?dev shows all 47 located villages");
  assert.ok(t.logs.some(([, m]) => m.includes("Villages without coordinates")));
  t.w.eval("map").fire("click", { latlng: t.w.L.latLng(30.7, 76.8) });
  assert.match(t.d.querySelector(".leaflet-popup-content").textContent, /lat: 30\.7000, lng: 76\.8000/); ok("dev click gives lat/lng");
  t.d.getElementById("toggleVillages").click();
  assert.equal(t.d.querySelectorAll(".leaflet-marker-icon .village-dot").length, 0); ok("village toggle hides markers");
  t.close();
}
// 3. One era built (1915)
{
  const t = await open({ "soi-1915": SOI });
  assert.deepEqual(buttons(t.d), ["1914", "Today"]); ok("only the built era gets a button, oldest first");
  assert.equal(pressed(t.d), "1914"); ok("starts on the oldest built era");
  assert.match(t.d.getElementById("layerDates").textContent, /^Surveyed 1912–14/); ok("caption leads with when the map was surveyed");
  const [ov] = overlays(t.w);
  assert.equal(ov._url, "tiles/soi-1915/{z}/{x}/{y}.webp"); ok("overlay uses meta.json format");
  assert.equal(ov.options.maxNativeZoom, 16); assert.equal(ov.options.minNativeZoom, 10);
  assert.ok(ov.options.bounds.contains([30.73, 76.78])); ok("overlay zooms and bounds from meta.json");
  assert.equal(t.w.eval("map").getMaxZoom(), 18); ok("zoom capped two levels past the scan");
  assert.equal(t.d.getElementById("swipe").hidden, false); assert.equal(ov.options.opacity, 1); ok("starts in swipe mode, old map at full strength");
  const m = t.w.eval("map");
  assert.ok(m.hasLayer(t.w.eval("paperTop")) && !m.hasLayer(t.w.eval("paperBase"))); ok("old side backed by paper, today's side left clear");
  assert.ok(m.options.maxBounds && m.options.maxBounds.contains([30.73, 76.78])); ok("view kept on the old map's area");
  const h = t.d.getElementById("swipeHandle");
  h.dispatchEvent(new t.w.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
  assert.equal(h.getAttribute("aria-valuenow"), "45"); ok("divider moves with the keyboard");
  t.d.getElementById("modeFade").click();
  assert.equal(t.d.getElementById("swipe").hidden, true); assert.equal(t.d.getElementById("opacitySection").hidden, false);
  assert.equal(ov.options.opacity, 0.8); assert.equal(ov.getContainer().style.clip, ""); assert.equal(t.w.eval("eraTopPane").style.clip, "");
  assert.ok(!t.w.eval("map").hasLayer(t.w.eval("paperTop"))); ok("fade mode: no clip, no paper, 80% opacity");
  const s = t.d.getElementById("opacity"); s.value = "30"; s.dispatchEvent(new t.w.Event("input"));
  assert.equal(ov.options.opacity, 0.3); assert.equal(t.d.getElementById("opacityVal").textContent, "30%"); ok("opacity slider");
  t.d.getElementById("modeSwipe").click();
  assert.equal(ov.options.opacity, 1); ok("back to swipe restores full strength");
  assert.equal(t.d.getElementById("layerCredits").textContent, "SoI credit line"); ok("credit shown for built era");
  t.d.querySelector('[data-id="none"]').click();
  assert.equal(overlays(t.w).length, 0); assert.equal(t.d.getElementById("compareSection").hidden, true);
  assert.equal(t.d.getElementById("swipe").hidden, true); assert.equal(t.w.eval("map").getMaxZoom(), 19);
  assert.ok(!t.w.eval("map").options.maxBounds && !t.w.eval("map").hasLayer(t.w.eval("paperTop"))); ok("Today removes the overlay, divider, paper and view limits");
  t.d.querySelector('[data-id="soi-1915"]').click();
  t.d.getElementById("toggleSatellite").click();
  assert.equal(overlays(t.w).length, 1); ok("satellite toggle keeps the overlay");
  t.close();
}
// 4. Both eras, switching
{
  const h = await open({ "soi-1915": SOI, "ams-1955": AMS });
  assert.deepEqual(buttons(h.d), ["1914", "Today"]); ok("an era marked preview stays off the timeline");
  h.close();
  const t = await open({ "soi-1915": SOI, "ams-1955": AMS }, "?preview");
  assert.deepEqual(buttons(t.d), ["1914", "1955", "Today"]);
  const cw = t.d.getElementById("compareWith");
  assert.deepEqual([...cw.options].map(o => o.textContent), ["Today", "1955"]); ok("compare list offers today and the other eras");
  cw.value = "ams-1955"; cw.dispatchEvent(new t.w.Event("change"));
  const urls = overlays(t.w).map(l => [l._url.split("/")[1], l.options.pane]).sort();
  assert.deepEqual(urls, [["ams-1955", "eraBase"], ["soi-1915", "eraTop"]]); ok("1915 can be compared against 1955");
  assert.ok(t.w.eval("map").hasLayer(t.w.eval("paperBase"))); ok("both sides backed by paper when comparing two eras");
  assert.equal(t.d.getElementById("swipeNow").value, "ams-1955"); ok("divider label follows the comparison");
  t.d.querySelector('[data-id="ams-1955"]').click();
  assert.equal(overlays(t.w).length, 1); assert.equal(cw.value, "none"); ok("picking the compared era falls back to today");
  cw.value = "soi-1915"; cw.dispatchEvent(new t.w.Event("change"));
  assert.equal(overlays(t.w).length, 2);
  t.d.querySelector('[data-id="none"]').click();
  assert.equal(overlays(t.w).length, 0); ok("Today clears both maps");
  t.d.querySelector('[data-id="ams-1955"]').click();
  assert.equal(overlays(t.w).length, 1); assert.equal(overlays(t.w)[0]._url, "tiles/ams-1955/{z}/{x}/{y}.webp");
  assert.equal(pressed(t.d), "1955"); ok("switching eras swaps the overlay");
  assert.match(t.d.getElementById("layerCredits").innerHTML, /SoI credit line<br>AMS credit line/);
  t.close();
}
// 5. Phone width
{
  const t = await open({ "soi-1915": SOI }, "", 390);
  assert.ok(t.d.getElementById("panel").classList.contains("collapsed")); ok("panel starts collapsed on phones");
  t.d.getElementById("panelToggle").click();
  assert.ok(!t.d.getElementById("panel").classList.contains("collapsed")); ok("panel opens on tap");
  t.close();
}
// 6. The tiles actually built in this repo
{
  const real = {};
  for (const id of ["soi-1915", "ams-1955"]) {
    const f = path.join(ROOT, "tiles", id, "meta.json");
    if (fs.existsSync(f)) real[id] = JSON.parse(fs.readFileSync(f, "utf8"));
  }
  if (Object.keys(real).length) {
    const t = await open(real, "?preview");
    assert.equal(buttons(t.d).length, 1 + Object.keys(real).length); ok("every built era gets a button");
    for (const [id, m] of Object.entries(real)) {
      // the tile under the city centre at maxzoom must exist on disk
      const z = m.maxzoom, n2 = 2 ** z, lat = 30.73 * Math.PI / 180;
      const x = Math.floor((76.78 + 180) / 360 * n2);
      const y = Math.floor((1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2 * n2);
      assert.ok(fs.existsSync(path.join(ROOT, "tiles", id, String(z), String(x), `${y}.${m.format}`)), `${id} ${z}/${x}/${y}`);
      assert.ok(m.credit && m.credit.length > 20, `${id} credit`);
    }
    ok("built tiles cover the city centre at max zoom, with credits");
    t.close();
  }
}
// 7. Spyglass lens (preview only, ?lens)
{
  const t = await open({ "soi-1915": SOI });
  assert.equal(t.d.getElementById("modeLens").hidden, true); assert.equal(t.d.getElementById("lens").hidden, true);
  assert.equal(t.w.eval("mode"), "swipe"); ok("lens hidden from visitors without ?lens");
  t.close();
}
{
  const t = await open({ "soi-1915": SOI }, "?lens", 390);
  const lens = t.d.getElementById("lens"), chip = t.d.getElementById("modeLens");
  assert.equal(chip.hidden, false); assert.equal(chip.getAttribute("aria-pressed"), "true");
  assert.equal(t.w.eval("mode"), "lens"); assert.equal(lens.hidden, false); assert.equal(t.d.getElementById("swipe").hidden, true);
  ok("?lens opens in lens mode with the Lens button on");
  assert.equal(t.w.eval("eraTopPane").style.clip, ""); assert.ok(t.w.eval("map").hasLayer(t.w.eval("paperTop")));
  assert.equal(t.d.getElementById("lensTag").textContent, t.w.eval("currentDef").year); ok("lens shows the picked era on paper, no swipe clip");
  t.d.getElementById("modeSwipe").click();
  assert.equal(lens.hidden, true); assert.equal(t.d.getElementById("swipe").hidden, false);
  assert.equal(chip.getAttribute("aria-pressed"), "false"); ok("Swipe hides the lens");
  chip.click(); assert.equal(lens.hidden, false); assert.equal(t.d.getElementById("swipe").hidden, true); ok("Lens button brings it back");
  t.d.querySelector('[data-id="none"]').click(); assert.equal(lens.hidden, true); ok("no lens on Today");
  assert.ok(!t.logs.some(([k]) => k === "jsdomError"), JSON.stringify(t.logs)); ok("no script errors with the lens");
  t.close();
}
// 8. Chandigarh look (the one before the signboard, kept at ?look)
{
  const t = await open({ "soi-1915": SOI }, "?look");
  assert.equal(t.d.documentElement.classList.contains("look"), true);
  assert.equal(t.d.documentElement.classList.contains("board"), false); assert.equal(t.d.querySelector(".cy-kerb"), null);
  ok("?look still shows the look before the signboard, alone");
  t.close();
}
{
  const t = await open({ "soi-1915": SOI }, "?look", 390);
  assert.equal(t.d.documentElement.classList.contains("look"), true);
  assert.ok(t.d.querySelector('link[href^="look/look.css"]')); ok("?look loads the Chandigarh look");
  assert.equal(t.d.querySelector(".cy-brand .cy-mark img").getAttribute("src"), "look/open-hand.svg"); assert.ok(t.d.querySelector(".cy-brand h1")); ok("hand-drawn Open Hand sits beside the title");
  const h = t.d.getElementById("swipeHandle");
  assert.ok(h.querySelector("svg")); assert.equal(h.getAttribute("role"), "slider"); ok("swipe handle is the manhole cover and still a slider");
  assert.ok(t.d.querySelector(".village-legend .cy-chair")); ok("chair sits by the village legend");
  assert.match(t.d.getElementById("credit").textContent, /not affiliated with the Chandigarh Administration/); ok("says it is not an official site");
  { const c = t.d.getElementById("cyCredits").textContent;
    assert.match(c, /Pedja Hadži-Manović/); assert.match(c, /CC BY 4\.0/);
    assert.ok(t.d.getElementById("cyCredits").contains(t.d.getElementById("layerCredits")));
    assert.ok(t.d.getElementById("cyCredits").contains(t.d.getElementById("links")));
    ok("credits the chair photo with its licence, in the Sources and credits fold with the Elsewhere links"); }
  t.d.getElementById("panelHeader").click(); assert.equal(t.d.getElementById("panel").classList.contains("collapsed"), false);
  ok("tapping the title still opens the panel on a phone");
  assert.ok(!t.logs.some(([k]) => k === "jsdomError"), JSON.stringify(t.logs)); ok("no script errors with the look");
  t.close();
}
// 8b. Signboard look (live for everyone)
{
  const t = await open({ "soi-1915": SOI });
  const root = t.d.documentElement.classList;
  assert.ok(root.contains("board") && !root.contains("look")); assert.ok(t.d.querySelector('link[href^="board/board.css"]')); assert.ok(t.d.querySelector(".cy-kerb")); ok("visitors get the signboard look without ?board");
  t.close();
}
{
  const t = await open({ "soi-1915": SOI }, "?board", 390);
  const root = t.d.documentElement.classList;
  assert.ok(root.contains("board") && !root.contains("look")); assert.ok(t.d.querySelector('link[href^="board/board.css"]')); ok("?board loads the signboard look alone");
  assert.equal(t.d.querySelector(".cy-year").textContent, "1914");
  const at = [...t.d.querySelectorAll("#yearButtons .year-btn")].map(b => parseFloat(b.style.left));
  assert.ok(at[0] < at[1] && at[1] <= 390); ok("eras stand in order on the road");
  t.d.querySelector('[data-id="none"]').click(); await new Promise(r => setTimeout(r, 20));
  assert.equal(t.d.querySelector(".cy-year").textContent, "Today"); ok("the panel names the year you are on");
  assert.equal(t.d.getElementById("panelToggle").textContent, "About");
  t.d.getElementById("panelToggle").click(); await new Promise(r => setTimeout(r, 20));
  assert.equal(t.d.getElementById("panelToggle").textContent, "Close"); assert.ok(!t.d.getElementById("panel").classList.contains("collapsed")); ok("About opens the panel and Close shuts it");
  const c = t.d.getElementById("cyCredits");
  assert.match(c.textContent, /Pedja Hadži-Manović/); assert.ok(c.contains(t.d.getElementById("layerCredits")) && c.contains(t.d.getElementById("links")) && c.contains(t.d.getElementById("photoCredits")));
  assert.match(t.d.getElementById("credit").textContent, /not affiliated with the Chandigarh Administration/); ok("signboard look keeps every credit");
  assert.equal(t.d.getElementById("swipeHandle").getAttribute("role"), "slider");
  assert.ok(!t.logs.some(([k]) => k === "jsdomError"), JSON.stringify(t.logs)); ok("no script errors with the signboard look");
  t.close();
}
// 9. Security: the Content Security Policy lets in everything the page loads, and odd addresses don't break it
{
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
  assert.ok(csp); ok("index.html sets a Content Security Policy");
  const head = html.slice(0, html.indexOf("</head>"));
  assert.ok(head.indexOf("Content-Security-Policy") < head.search(/<(link|script)\b/)); ok("the policy comes before anything is loaded");
  const dir = Object.fromEntries(csp.split(";").map(s => s.trim().split(/\s+/)).filter(a => a[0]).map(([k, ...v]) => [k, v]));
  assert.deepEqual(dir["object-src"], ["'none'"]); assert.deepEqual(dir["base-uri"], ["'none'"]);
  const allows = (k, url) => {
    const u = new URL(url.replace(/\{s\}/g, "a").replace(/\{[a-z]\}/g, "1"));
    return (dir[k] || dir["default-src"]).some(src => {
      if (!src.startsWith("https://")) return false;
      const wild = src.includes("://*.");
      const s = new URL(src.replace("://*.", "://"));
      const hostOk = wild ? u.hostname.endsWith("." + s.hostname) : u.hostname === s.hostname;
      return hostOk && (s.pathname === "/" || u.pathname.startsWith(s.pathname));
    });
  };
  const code = [html, ...["lens.js", "look/look.js", "board/board.js", "photos/photos.js"].map(f => fs.readFileSync(path.join(ROOT, f), "utf8"))].join("\n");
  const scripts = [...code.matchAll(/<script[^>]+src="(https:[^"]+)"/g)].map(m => m[1]);
  const styles = [...code.matchAll(/<link [^>]*href="?'?\s*(https:[^"' ]+)/g)].map(m => m[1])
    .filter(u => !/^https:\/\/fonts\.g(oogleapis|static)\.com\/?$/.test(u));   // preconnect hints
  const tiles = [...code.matchAll(/["'`](https:\/\/[^"'`]+\{z\}[^"'`]*)/g)].map(m => m[1]);
  assert.ok(scripts.length >= 1 && styles.length >= 3 && tiles.length >= 6, JSON.stringify({ scripts, styles, tiles }));
  for (const u of scripts) assert.ok(allows("script-src", u), "script blocked: " + u);
  for (const u of styles) assert.ok(allows("style-src", u), "style blocked: " + u);
  for (const u of tiles) assert.ok(allows("img-src", u), "tiles blocked: " + u);
  assert.ok(allows("font-src", "https://fonts.gstatic.com/s/x.woff2"));
  // Esri sends satellite tiles on from clarity.maptiles to wayback.maptiles; the policy checks that address too
  assert.ok(allows("img-src", "https://wayback.maptiles.arcgis.com/arcgis/rest/services/world_imagery/mapserver/tile/11351/15/13439/23373"));
  assert.ok(!allows("script-src", "https://unpkg.com/evil@1.0.0/x.js")); assert.ok(!allows("img-src", "https://example.com/x.png"));
  ok("the policy lets in every script, stylesheet, font and tile server the page uses, and nothing else");
  assert.match(html, /<meta name="referrer" content="strict-origin-when-cross-origin">/); ok("referrer policy keeps page addresses private but lets OpenStreetMap see the site");
}
{
  const t = await open({ "soi-1915": SOI }, "?today=constructor&font=__proto__&photos", 390);
  assert.ok(!t.logs.some(([k]) => k === "jsdomError"), JSON.stringify(t.logs));
  assert.ok(t.w.eval("baseOSM")._url.includes("tile.openstreetmap.org"));
  ok("odd values in the address fall back to the normal map and fonts");
  const links = [...t.d.querySelectorAll('a[target="_blank"]')];
  assert.ok(links.length > 3);
  assert.deepEqual(links.filter(a => !/\bnoopener\b/.test(a.rel)).map(a => a.href), []); ok("every link that opens a new tab uses rel=noopener");
  t.close();
}

console.log(`\nall ${n} checks passed`);
