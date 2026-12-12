/* Chandigarh look: the site's own drawings and colours.
   Original drawings made for this site, after three things that mean
   Chandigarh: the Open Hand (logo and favicon), the city-plan manhole covers
   (the swipe handle) and Pierre Jeanneret's cane chair with compass legs
   (beside the village stories). Styles are in look/look.css, scoped to
   html.look. The drawings are also kept as files in look/ for reuse.

   Preview: only with ?look in the address. index.html decides (LOOK_LIVE in
   its <head>): it adds the html.look class and the stylesheet before the page
   draws, so there is no flash of the old look. */

(function () {
  if (!document.documentElement.classList.contains("look")) return;

  const HAND = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="-2 -1 68 68"> <g fill="currentColor" transform="rotate(-8 32 36)"> <path d="M12.96 41.81 L5.25 19.09 C3.93 15.20 15.85 12.14 16.56 16.18 L20.75 39.81 Z M21.57 39.67 L17.04 11.54 C16.39 7.49 29.33 6.40 29.36 10.50 L29.58 39.00 Z M30.42 39.00 L30.63 11.50 C30.66 7.40 43.45 8.48 42.80 12.52 L38.43 39.67 Z M39.25 39.81 L43.18 17.66 C43.89 13.62 55.59 16.62 54.27 20.51 L47.04 41.81 Z M10.27 35.34 L49.73 35.34 L50.73 44 C50.73 52 39 57 34 57 L26 57 C20 57 10.27 51 10.27 42 Z M43.92 44.88 L58.04 32.17 C61.39 29.15 66.52 38.73 63.18 41.75 L50.54 53.12 Z"/> <rect x="28.2" y="56" width="3.6" height="12"/> </g> </svg>`;
  const MANHOLE = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#2b2925"/><circle cx="50" cy="50" r="45.5" fill="none" stroke="#4f4a42" stroke-width="2.2"/><circle cx="97.30" cy="50.00" r="0.75" fill="#4f4a42"/><circle cx="95.69" cy="62.24" r="0.75" fill="#4f4a42"/><circle cx="90.96" cy="73.65" r="0.75" fill="#4f4a42"/><circle cx="83.45" cy="83.45" r="0.75" fill="#4f4a42"/><circle cx="73.65" cy="90.96" r="0.75" fill="#4f4a42"/><circle cx="62.24" cy="95.69" r="0.75" fill="#4f4a42"/><circle cx="50.00" cy="97.30" r="0.75" fill="#4f4a42"/><circle cx="37.76" cy="95.69" r="0.75" fill="#4f4a42"/><circle cx="26.35" cy="90.96" r="0.75" fill="#4f4a42"/><circle cx="16.55" cy="83.45" r="0.75" fill="#4f4a42"/><circle cx="9.04" cy="73.65" r="0.75" fill="#4f4a42"/><circle cx="4.31" cy="62.24" r="0.75" fill="#4f4a42"/><circle cx="2.70" cy="50.00" r="0.75" fill="#4f4a42"/><circle cx="4.31" cy="37.76" r="0.75" fill="#4f4a42"/><circle cx="9.04" cy="26.35" r="0.75" fill="#4f4a42"/><circle cx="16.55" cy="16.55" r="0.75" fill="#4f4a42"/><circle cx="26.35" cy="9.04" r="0.75" fill="#4f4a42"/><circle cx="37.76" cy="4.31" r="0.75" fill="#4f4a42"/><circle cx="50.00" cy="2.70" r="0.75" fill="#4f4a42"/><circle cx="62.24" cy="4.31" r="0.75" fill="#4f4a42"/><circle cx="73.65" cy="9.04" r="0.75" fill="#4f4a42"/><circle cx="83.45" cy="16.55" r="0.75" fill="#4f4a42"/><circle cx="90.96" cy="26.35" r="0.75" fill="#4f4a42"/><circle cx="95.69" cy="37.76" r="0.75" fill="#4f4a42"/><clipPath id="mh-in"><circle cx="50" cy="50" r="41.5"/></clipPath><g clip-path="url(#mh-in)"><rect x="6.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="26.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="41.20" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="56.40" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="71.60" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="86.80" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="6.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="17.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="28.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="40.10" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="51.30" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="62.50" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="73.70" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="84.90" y="102.00" width="8.6" height="12.4" rx="0.8" fill="#7a7366"/><rect x="38" y="13.5" width="24" height="9.5" rx="0.8" fill="#7a7366"/><rect x="40" y="15.5" width="5" height="5.5" fill="#2b2925"/><rect x="47" y="15.5" width="6.5" height="5.5" fill="#2b2925"/><rect x="55.5" y="15.5" width="4.5" height="5.5" fill="#2b2925"/><path d="M66 13 C72 11 80 14 82 19 C84 24 78 26 72 24.5 C67 23.5 63 21 63.5 17 C64 15 65 13.6 66 13 Z" fill="#7a7366"/><path d="M50.2 24 C48 34 53 42 50 52 C47.5 60 52 66 49 76" fill="none" stroke="#7a7366" stroke-width="1.3" stroke-linecap="round"/></g></svg>`;
  const CHAIR = `<svg xmlns="http://www.w3.org/2000/svg" class="cy-chair" aria-hidden="true" focusable="false" viewBox="14 14 100 92" fill="none" stroke-linecap="round" stroke-linejoin="round"> <defs> <pattern id="cy-cane" width="4.6" height="4.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"> <path d="M0 2.3h4.6M2.3 0v4.6" stroke="#c49a5c" stroke-width=".8"/> </pattern> </defs> <g stroke="#6b4423" stroke-width="3" opacity=".35"> <path d="M72 41 L56 91 M72 41 L98 89 M42 41 L106 41"/> </g> <path d="M80 72 L94 63 L106 21 L92 30 Z" fill="url(#cy-cane)" stroke="#6b4423" stroke-width="2.4"/> <path d="M34 74 L80 72 L94 63 L48 65 Z" fill="url(#cy-cane)" stroke="#6b4423" stroke-width="2.4"/> <g stroke="#6b4423" stroke-width="4.2"> <path d="M58 52 L42 102"/> <path d="M58 52 L84 100"/> <path d="M28 52 L92 52"/> </g> </svg>`;

  /* Brand: hand mark on a yellow tile, title on two lines, a short tagline. */
  const h1 = document.querySelector(".panel-header h1");
  if (h1 && !document.querySelector(".cy-brand")) {
    const brand = document.createElement("div");
    brand.className = "cy-brand";
    const mark = document.createElement("span");
    mark.className = "cy-mark";
    mark.innerHTML = HAND;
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

  /* Village legend: pull up a chair. */
  const hint = document.querySelector(".village-legend .legend-hint");
  if (hint) hint.innerHTML = CHAIR + "<span>Pull up a chair. Tap a dot for the village’s story.</span>";

  /* Say plainly that this is not an official site. */
  const credit = document.getElementById("credit");
  if (credit && !credit.querySelector(".cy-independent")) {
    const p = document.createElement("p");
    p.className = "cy-independent";
    p.textContent = "An independent history project, not affiliated with the Chandigarh Administration. " +
      "The drawings are our own, after the Open Hand, the city’s manhole covers and Pierre Jeanneret’s chair.";
    credit.appendChild(p);
  }

  /* Favicon and phone browser colour. */
  const icon = document.createElement("link");
  icon.rel = "icon"; icon.type = "image/svg+xml"; icon.href = "look/favicon.svg";
  document.head.appendChild(icon);
  const theme = document.createElement("meta");
  theme.name = "theme-color"; theme.content = "#ebe7df";
  document.head.appendChild(theme);
})();
