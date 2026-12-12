/* Chandigarh look: three things that mean Chandigarh.
   - The Open Hand: a real photo (logo and favicon), look/open-hand.jpg,
     cropped from Ravjot Singh's photo on Wikimedia Commons, CC BY-SA 3.0.
   - Pierre Jeanneret's office chair: a real photo with the background taken
     out (village stories), look/chair.png, from Pedja Hadži-Manović,
     P! Galerie, on Wikimedia Commons, CC BY 4.0.
   - A city-plan manhole cover: our own drawing (the swipe handle).
   Both licences need the credit line this file adds to #credit; keep it.
   Styles are in look/look.css, scoped to html.look.

   Preview: only with ?look in the address. index.html decides (LOOK_LIVE in
   its <head>): it adds the html.look class and the stylesheet before the page
   draws, so there is no flash of the old look. */

(function () {
  if (!document.documentElement.classList.contains("look")) return;

  const MANHOLE = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#2b2925"/><circle cx="50" cy="50" r="45.5" fill="none" stroke="#4f4a42" stroke-width="2.2"/><circle cx="97.30" cy="50.00" r="0.75" fill="#4f4a42"/><circle cx="95.69" cy="62.24" r="0.75" fill="#4f4a42"/><circle cx="90.96" cy="73.65" r="0.75" fill="#4f4a42"/><circle cx="83.45" cy="83.45" r="0.75" fill="#4f4a42"/><circle cx="73.65" cy="90.96" r="0.75" fill="#4f4a42"/><circle cx="62.24" cy="95.69" r="0.75" fill="#4f4a42"/><circle cx="50.00" cy="97.30" r="0.75" fill="#4f4a42"/><circle cx="37.76" cy="95.69" r="0.75" fill="#4f4a42"/><circle cx="26.35" cy="90.96" r="0.75" fill="#4f4a42"/><circle cx="16.55" cy="83.45" r="0.75" fill="#4f4a42"/><circle cx="9.04" cy="73.65" r="0.75" fill="#4f4a42"/><circle cx="4.31" cy="62.24" r="0.75" fill="#4f4a42"/><circle cx="2.70" cy="50.00" r="0.75" fill="#4f4a42"/><circle cx="4.31" cy="37.76" r="0.75" fill="#4f4a42"/><circle cx="9.04" cy="26.35" r="0.75" fill="#4f4a42"/><circle cx="16.55" cy="16.55" r="0.75" fill="#4f4a42"/><circle cx="26.35" cy="9.04" r="0.75" fill="#4f4a42"/><circle cx="37.76" cy="4.31" r="0.75" fill="#4f4a42"/><circle cx="50.00" cy="2.70" r="0.75" fill="#4f4a42"/><circle cx="62.24" cy="4.31" r="0.75" fill="#4f4a42"/><circle cx="73.65" cy="9.04" r="0.75" fill="#4f4a42"/><circle cx="83.45" cy="16.55" r="0.75" fill="#4f4a42"/><circle cx="90.96" cy="26.35" r="0.75" fill="#4f4a42"/><circle cx="95.69" cy="37.76" r="0.75" fill="#4f4a42"/><clipPath id="mh-in"><circle cx="50" cy="50" r="41.5"/></clipPath><g clip-path="url(#mh-in)"><rect x="6.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="38" y="13.5" width="24" height="9.5" rx="0.8" fill="#7a7366"/><rect x="40" y="15.5" width="5" height="5.5" fill="#2b2925"/><rect x="47" y="15.5" width="6.5" height="5.5" fill="#2b2925"/><rect x="55.5" y="15.5" width="4.5" height="5.5" fill="#2b2925"/><path d="M66 13 C72 11 80 14 82 19 C84 24 78 26 72 24.5 C67 23.5 63 21 63.5 17 C64 15 65 13.6 66 13 Z" fill="#7a7366"/><path d="M50.2 24 C48 34 53 42 50 52 C47.5 60 52 66 49 76" fill="none" stroke="#7a7366" stroke-width="1.3" stroke-linecap="round"/></g></svg>`;

  /* Brand: the Open Hand photo, title on two lines, a short tagline. */
  const h1 = document.querySelector(".panel-header h1");
  if (h1 && !document.querySelector(".cy-brand")) {
    const brand = document.createElement("div");
    brand.className = "cy-brand";
    const mark = document.createElement("span");
    mark.className = "cy-mark";
    const photo = document.createElement("img");
    photo.src = "look/open-hand.jpg";
    photo.alt = "";
    photo.width = 80; photo.height = 80;
    mark.appendChild(photo);
    h1.parentNode.insertBefore(brand, h1);
    const words = document.createElement("div");
    words.appendChild(h1);
    const tag = document.createElement("div");
    tag.className = "cy-tagline";
    tag.textContent = "The city before the city";
    words.appendChild(tag);
    brand.appendChild(mark);
    brand.appendChild(words);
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

  /* Say plainly that this is not an official site. */
  const credit = document.getElementById("credit");
  if (credit && !credit.querySelector(".cy-independent")) {
    const p = document.createElement("p");
    p.className = "cy-independent";
    p.textContent = "An independent history project, not affiliated with the Chandigarh Administration.";
    credit.appendChild(p);
    const photos = document.createElement("p");
    photos.className = "cy-photo-credits";
    photos.innerHTML =
      'Open Hand photo: Ravjot Singh, <a href="https://commons.wikimedia.org/wiki/File:Open_Hand_Monument_in_Chandigarh.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, ' +
      '<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, cropped. ' +
      'Chair photo: Pedja Hadži-Manović, P! Galerie, <a href="https://commons.wikimedia.org/wiki/File:Office_chair_by_Pierre_Jeanneret_(PJ-SI-28-A),_P!_Galerie.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>, ' +
      '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, background removed. ' +
      'Manhole cover drawing: our own.';
    credit.appendChild(photos);
  }

  /* Favicon and phone browser colour. */
  const icon = document.createElement("link");
  icon.rel = "icon"; icon.type = "image/png"; icon.href = "look/favicon.png";
  document.head.appendChild(icon);
  const touch = document.createElement("link");
  touch.rel = "apple-touch-icon"; touch.href = "look/apple-touch-icon.png";
  document.head.appendChild(touch);
  const theme = document.createElement("meta");
  theme.name = "theme-color"; theme.content = "#ebe7df";
  document.head.appendChild(theme);
})();
