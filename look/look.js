/* Chandigarh look: three things that mean Chandigarh.
   - The Open Hand: our own hand-made drawing (logo and favicon),
     look/open-hand.svg and look/favicon.svg.
   - Pierre Jeanneret's office chair: a real photo with the background taken
     out (village stories), look/chair.png, from Pedja Hadži-Manović,
     P! Galerie, on Wikimedia Commons, CC BY 4.0.
   - A city-plan manhole cover: our own drawing (the swipe handle).
   The chair photo's licence needs the credit line this file adds under Sources and credits; keep it.
   Styles are in look/look.css, scoped to html.look.

   Preview: only with ?look in the address. index.html decides (LOOK_LIVE in
   its <head>): it adds the html.look class and the stylesheet before the page
   draws, so there is no flash of the old look. */

(function () {
  if (!document.documentElement.classList.contains("look")) return;

  const MANHOLE = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#23272b"/><circle cx="50" cy="50" r="45.5" fill="none" stroke="#4a5058" stroke-width="2.2"/><circle cx="97.30" cy="50.00" r="0.75" fill="#4a5058"/><circle cx="95.69" cy="62.24" r="0.75" fill="#4a5058"/><circle cx="90.96" cy="73.65" r="0.75" fill="#4a5058"/><circle cx="83.45" cy="83.45" r="0.75" fill="#4a5058"/><circle cx="73.65" cy="90.96" r="0.75" fill="#4a5058"/><circle cx="62.24" cy="95.69" r="0.75" fill="#4a5058"/><circle cx="50.00" cy="97.30" r="0.75" fill="#4a5058"/><circle cx="37.76" cy="95.69" r="0.75" fill="#4a5058"/><circle cx="26.35" cy="90.96" r="0.75" fill="#4a5058"/><circle cx="16.55" cy="83.45" r="0.75" fill="#4a5058"/><circle cx="9.04" cy="73.65" r="0.75" fill="#4a5058"/><circle cx="4.31" cy="62.24" r="0.75" fill="#4a5058"/><circle cx="2.70" cy="50.00" r="0.75" fill="#4a5058"/><circle cx="4.31" cy="37.76" r="0.75" fill="#4a5058"/><circle cx="9.04" cy="26.35" r="0.75" fill="#4a5058"/><circle cx="16.55" cy="16.55" r="0.75" fill="#4a5058"/><circle cx="26.35" cy="9.04" r="0.75" fill="#4a5058"/><circle cx="37.76" cy="4.31" r="0.75" fill="#4a5058"/><circle cx="50.00" cy="2.70" r="0.75" fill="#4a5058"/><circle cx="62.24" cy="4.31" r="0.75" fill="#4a5058"/><circle cx="73.65" cy="9.04" r="0.75" fill="#4a5058"/><circle cx="83.45" cy="16.55" r="0.75" fill="#4a5058"/><circle cx="90.96" cy="26.35" r="0.75" fill="#4a5058"/><circle cx="95.69" cy="37.76" r="0.75" fill="#4a5058"/><clipPath id="mh-in"><circle cx="50" cy="50" r="41.5"/></clipPath><g clip-path="url(#mh-in)"><rect x="6.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="6.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="6.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="6.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="40.10" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="6.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="40.10" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="6.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="17.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="28.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="40.10" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="51.30" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="62.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="73.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="84.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#78808a"/><rect x="38" y="13.5" width="24" height="9.5" rx="0.8" fill="#78808a"/><rect x="40" y="15.5" width="5" height="5.5" fill="#23272b"/><rect x="47" y="15.5" width="6.5" height="5.5" fill="#23272b"/><rect x="55.5" y="15.5" width="4.5" height="5.5" fill="#23272b"/><path d="M66 13 C72 11 80 14 82 19 C84 24 78 26 72 24.5 C67 23.5 63 21 63.5 17 C64 15 65 13.6 66 13 Z" fill="#78808a"/><path d="M50.2 24 C48 34 53 42 50 52 C47.5 60 52 66 49 76" fill="none" stroke="#78808a" stroke-width="1.3" stroke-linecap="round"/></g></svg>`;

  /* Brand: our drawn Open Hand and the title on two lines. */
  const h1 = document.querySelector(".panel-header h1");
  if (h1 && !document.querySelector(".cy-brand")) {
    const brand = document.createElement("div");
    brand.className = "cy-brand";
    const mark = document.createElement("span");
    mark.className = "cy-mark";
    const photo = document.createElement("img");
    photo.src = "look/open-hand.svg";
    photo.alt = "";
    photo.width = 80; photo.height = 80;
    mark.appendChild(photo);
    h1.parentNode.insertBefore(brand, h1);
    const words = document.createElement("div");
    words.appendChild(h1);
    brand.appendChild(mark);
    brand.appendChild(words);
  }

  /* The panel button reads Show / Hide in sentence case, not capitals. */
  const toggle = document.querySelector(".panel-toggle");
  if (toggle) {
    const tidy = () => {
      const t = toggle.textContent;
      const want = t.charAt(0) + t.slice(1).toLowerCase();
      if (t !== want) toggle.textContent = want;
    };
    tidy();
    new MutationObserver(tidy).observe(toggle, { childList: true, characterData: true, subtree: true });
  }

  /* Swipe handle: a manhole cover. The handle keeps its role and label. */
  const handle = document.getElementById("swipeHandle");
  if (handle) handle.innerHTML = MANHOLE;

  /* Village stories: the chair heads the legend and every story. */
  const hint = document.querySelector(".village-legend .legend-hint");
  if (hint) {
    hint.innerHTML = '<img class="cy-chair" src="look/chair.png" alt="" width="70" height="107">' +
      '<span><b>Village stories</b>Tap a dot on the map to read what became of that village.</span>';
  }

  /* Credits. The panel ends with "Inspired by BLR Yesterday", a line on what
     this project is, and one "Sources and credits" line that opens. Inside it:
     the Elsewhere links, every map source line, and the chair photo credit
     (its CC BY 4.0 licence needs it; keep it). */
  const credit = document.getElementById("credit");
  if (credit && !document.getElementById("cyCredits")) {
    const layerCredits = document.getElementById("layerCredits");
    const inspired = Array.from(credit.querySelectorAll("p")).find(p => /Inspired by/.test(p.textContent));
    if (inspired) inspired.className = "cy-inspired";
    const about = document.createElement("p");
    about.className = "cy-about";
    about.textContent = "An independent history project that maps the villages and fields that became Chandigarh, using old survey maps. It is not affiliated with the Chandigarh Administration.";
    credit.appendChild(about);

    const details = document.createElement("details");
    details.id = "cyCredits";
    details.className = "cy-credits";
    details.innerHTML = '<summary>Sources and credits</summary><div class="cy-credits-body"></div>';
    const body = details.querySelector(".cy-credits-body");
    const links = document.getElementById("links");
    if (links) {
      const label = links.previousElementSibling;
      if (label && label.classList.contains("section-label")) { label.classList.add("cy-credits-label"); body.appendChild(label); }
      body.appendChild(links);
    }
    if (layerCredits) body.appendChild(layerCredits);
    const photos = document.createElement("p");
    photos.className = "cy-photo-credits";
    photos.innerHTML =
      'Chair photo: Pedja Hadži-Manović, P! Galerie, <a href="https://commons.wikimedia.org/wiki/File:Office_chair_by_Pierre_Jeanneret_(PJ-SI-28-A),_P!_Galerie.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, ' +
      '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, background removed. ' +
      'Open Hand and manhole cover drawings: our own.';
    body.appendChild(photos);
    credit.appendChild(details);
  }

  /* Favicon and phone browser colour. */
  const icon = document.createElement("link");
  icon.rel = "icon"; icon.type = "image/svg+xml"; icon.href = "look/favicon.svg";
  document.head.appendChild(icon);
  const touch = document.createElement("link");
  touch.rel = "apple-touch-icon"; touch.href = "look/apple-touch-icon.png";
  document.head.appendChild(touch);
  const theme = document.createElement("meta");
  theme.name = "theme-color"; theme.content = "#22262a";
  document.head.appendChild(theme);
})();
