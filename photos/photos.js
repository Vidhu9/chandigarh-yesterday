/* Old photos of Chandigarh, pinned where they were taken.
   Preview only: index.html?photos. Set PHOTOS_LIVE to true to show them to
   everyone. Each pin is a place; tap it for a card with that place's photos,
   oldest first. Tap a photo to see it full screen.

   Real archival photos only, mostly from Wikimedia Commons and ETH Library;
   a few that Vidhu sent (some from the chandigarhbackstory Instagram account) are of unknown owner. Every
   one is credited in the panel's "Sources and credits" fold (built by
   look/look.js) and in photos/CREDITS.md. */
(function () {
  const PHOTOS_LIVE = true;
  if (!PHOTOS_LIVE && !new URLSearchParams(location.search).has("photos")) return;
  if (typeof map === "undefined" || typeof L === "undefined") return;

  const PLACES = [
    {
      id: "capitol",
      name: "Capitol Complex",
      lat: 30.7573, lng: 76.8067,
      pin: "photos/hc-1955-pin.webp",
      photos: [
        { src: "photos/modulor-1951.webp", w: 900, h: 884, year: "1951",
          caption: "Le Corbusier holds up a cut-out of his Modulor man against the empty plain chosen for the new capital. Photo filed with the Capitol Complex; the exact spot is not recorded.",
          credit: "Pierre Jeanneret, 1951", file: "Modulor_Chandigarh_le_Corbusier.jpg" },
        { src: "photos/corbu-jeep-1951.webp", w: 900, h: 892, year: "1951",
          caption: "Le Corbusier points out the ground from beside his Willys jeep while surveying the site of the new city. The exact spot is not recorded.",
          credit: "Pierre Jeanneret, 1951", file: "Le_Corbusier_surveying_Chandigarh.jpg" },
        { src: "photos/corbu-map-1951.webp", w: 900, h: 851, year: "1951",
          caption: "Le Corbusier studies a map with a pencil in hand, riding in the jeep across the open fields that would become Chandigarh.",
          credit: "Photographer unknown, 1951", file: "Le_Corbusier_Chandigarh_car.jpg" },
        { src: "photos/plain-1951.webp", w: 900, h: 898, year: "1951",
          caption: "The open plain at the foot of the Shivalik hills, with terraced fields under a big tree, photographed in 1951 as the site for the new capital was being chosen.",
          credit: "Pierre Jeanneret fonds, ARCH264635, 1951", url: "https://www.cca.qc.ca/en/articles/issues/5/journeys-and-translation/33363/chandigarh-before-chandigarh", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/village-1951.webp", w: 897, h: 900, year: "1951",
          caption: "Children by a flooded village pond with a bullock cart and thatched huts behind, one of the villages on the land that became Chandigarh.",
          credit: "Pierre Jeanneret fonds, ARCH264682, 1951", url: "https://www.cca.qc.ca/en/articles/issues/5/journeys-and-translation/33363/chandigarh-before-chandigarh", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/hc-1952.webp", w: 900, h: 897, year: "1952",
          caption: "Digging the High Court's foundations with donkeys and hand tools. The three shadows in front are Le Corbusier, Jeet Malhotra and Pierre Jeanneret.",
          credit: "Pierre Jeanneret, 1952", file: "Excavation_of_foundation_of_High_Court_Building_Chandigarh.jpg" },
        { src: "photos/hc-1955.webp", w: 900, h: 890, year: "1955",
          caption: "The finished High Court, the first building of the Capitol, with Le Corbusier waving in the foreground. Its columns were first painted white.",
          credit: "Photographer unknown, 1955", file: "High_court_Chandigarh.jpg" },
        { src: "photos/nehru-corbu-1955.webp", w: 900, h: 844, year: "1955",
          caption: "Le Corbusier and Prime Minister Jawaharlal Nehru at the High Court's inauguration.",
          credit: "Photographer unknown, 1955", file: "Le_Corbusier_and_Jawaharlal_Nehru.jpg" },
        { src: "photos/hc-herve-1955.webp", w: 900, h: 878, year: "1955",
          caption: "Sun and shadow under the High Court's concrete canopy, photographed by Lucien Hervé, Le Corbusier's own photographer, the year the building opened.",
          credit: "Lucien Hervé, 1955", file: "Lucien_Hervé_High_Court_of_Justice.jpg" },
        { src: "photos/corbu-herve-1955.webp", w: 651, h: 900, year: "1955",
          caption: "Le Corbusier looks up at the High Court's ramp while Lucien Hervé, camera in hand, stands beside him.",
          credit: "Photographer unknown, 1955", file: "Lucien_Hervé_le_Corbusier.jpg" },
        { src: "photos/assembly-foundations-1955.webp", w: 900, h: 807, year: "1955",
          caption: "Workers in the deep trench dug for the Assembly's foundations, with the finished High Court across the plain behind.",
          credit: "Jeet Malhotra, 1955, Pierre Jeanneret fonds, ARCH265495", url: "https://www.cca.qc.ca/en/search/details/collection/object/437293", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/corbu-jeanneret-1950s.webp", w: 900, h: 890, year: "1950s",
          caption: "Le Corbusier, seated, and his cousin Pierre Jeanneret, who stayed on to build much of the city, in a drawing office in Chandigarh with sketches pinned along the wall.",
          credit: "Photographer unknown, about 1950–57", file: "Pierre_Jeanneret_Le_Corbusier.jpg" },
        { src: "photos/assembly-porch-1950s.webp", w: 680, h: 431, year: "late 1950s",
          caption: "Workers and scaffolding under the Assembly's great porch while it was still being built, with the finished Secretariat on the left.",
          credit: "Photographer unknown, late 1950s", source: "found online", rights: "owner unknown" },
        { src: "photos/nehru-secretariat-1960s.webp", w: 631, h: 636, year: "1958–64",
          caption: "Jawaharlal Nehru speaks from a stage in front of the newly built Secretariat, from the papers of the architect Aditya Prakash.",
          credit: "Photographer not named, 1958–64, Aditya Prakash fonds, ARCH284049", url: "https://www.cca.qc.ca/en/search/details/collection/object/514983", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/assembly-building-1960.webp", w: 588, h: 588, year: "about 1960",
          caption: "The Assembly rising among steel rods and concrete walls, with the frame of its great tower in the middle.",
          credit: "Pierre Jeanneret, about 1960, Pierre Jeanneret fonds, ARCH268829", url: "https://www.cca.qc.ca/en/search/details/collection/object/444415", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/assembly-cyclists-1964.webp", w: 861, h: 646, year: "about 1964",
          caption: "Men walk their bicycles across the still-bare Capitol plain, with the finished Assembly and the Secretariat behind them.",
          credit: "Jeet Malhotra, about 1964, Pierre Jeanneret fonds, ARCH402373", url: "https://www.cca.qc.ca/en/search/details/collection/object/509101", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/high-court-1989.webp", w: 900, h: 613, year: "1989",
          caption: "The High Court thirty years on, its three tall pillars now painted green, yellow and pink.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045204, CC BY-SA 4.0", file: "SIK_03-045204",
          url: "https://doi.org/10.3932/ethz-a-000786154", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/secretariat-1989.webp", w: 900, h: 613, year: "1989",
          caption: "The Secretariat, the long office block of the Capitol, with scooters and cycles parked under the trees.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045206, CC BY-SA 4.0", file: "SIK_03-045206",
          url: "https://doi.org/10.3932/ethz-a-000786156", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/open-hand-1992.webp", w: 900, h: 604, year: "1992",
          caption: "Le Corbusier's Open Hand on its pedestal at the Capitol, with the Shivalik hills behind. It was only built in 1985, twenty years after his death.",
          credit: "Hans-Peter Bärtschi, Feb 1992, ETH Library Zurich, Image Archive / SIK_03-044892, CC BY-SA 4.0", file: "SIK_03-044892",
          url: "https://doi.org/10.3932/ethz-a-000785842", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/assembly-1992.webp", w: 607, h: 900, year: "1992",
          caption: "The Assembly's curved tower and pyramid roof rising above the building's concrete frame.",
          credit: "Hans-Peter Bärtschi, Feb 1992, ETH Library Zurich, Image Archive / SIK_03-045456, CC BY-SA 4.0", file: "SIK_03-045456",
          url: "https://doi.org/10.3932/ethz-a-000795345", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" }
      ]
    },
    {
      id: "rock-garden",
      name: "Rock Garden, Sector 1",
      lat: 30.7532, lng: 76.8066,
      pin: "photos/rock-garden-1989-falls-pin.webp",
      photos: [
        { src: "photos/rock-garden-1989-chairs.webp", w: 900, h: 613, year: "1989",
          caption: "Rows of figures and concrete chairs in Nek Chand's Rock Garden, made from rubble and waste the growing city threw away.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045194, CC BY-SA 4.0", file: "SIK_03-045194",
          url: "https://doi.org/10.3932/ethz-a-000786144", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/rock-garden-1989-falls.webp", w: 900, h: 613, year: "1989",
          caption: "Water spills down a stone wall into a pool in the Rock Garden.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045196, CC BY-SA 4.0", file: "SIK_03-045196",
          url: "https://doi.org/10.3932/ethz-a-000786146", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/rock-garden-1992.webp", w: 900, h: 613, year: "1992",
          caption: "Visitors on one of the Rock Garden's narrow paths, squeezed between high walls of stone.",
          credit: "Hans-Peter Bärtschi, Feb 1992, ETH Library Zurich, Image Archive / SIK_03-045451, CC BY-SA 4.0", file: "SIK_03-045451",
          url: "https://doi.org/10.3932/ethz-a-000795340", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" }
      ]
    },
    {
      id: "istc",
      name: "Indo-Swiss Training Centre, Sector 30",
      lat: 30.7157, lng: 76.7870,
      pin: "photos/istc-1963-pin.webp",
      photos: [
        { src: "photos/istc-1963.webp", w: 900, h: 599, year: "1963",
          caption: "Jawaharlal Nehru arrives to open the Indo-Swiss Training Centre on 18 December 1963. The new flats of the city's early sectors stand behind him.",
          credit: "Photographer unknown, 1963, print kept by the centre's alumni", file: "Jawaharlal_Nehru_arriving_at_the_Indo-Swiss_Training_Centre,_Chandigarh,_1963.jpg" },
        { src: "photos/istc-nehru-1963.webp", w: 600, h: 900, year: "1963",
          caption: "Nehru, a flower in his buttonhole, stands with dignitaries outside the new brick building of the Indo-Swiss Training Centre on its opening day, 18 December 1963.",
          credit: "Photographer unknown, 1963, print kept by the centre's alumni", file: "Jawaharlal_Nehru_at_the_Indo-Swiss_Training_Centre,_Chandigarh,_1963.jpg" },
        { src: "photos/istc-1963-speak.webp", w: 600, h: 900, year: "1963",
          caption: "Nehru speaks under a patterned shamiana at the opening of the Indo-Swiss Training Centre, 18 December 1963, a few months before his death.",
          credit: "Photographer unknown, 1963, print kept by the centre's alumni", file: "Jawaharlal_Nehru_speaking_at_the_inauguration_of_the_Indo-Swiss_Training_Centre,_Chandigarh,_1963.jpg" },
        { src: "photos/istc-1963-exhibit.webp", w: 600, h: 900, year: "1963",
          caption: "Still garlanded, Nehru is shown an exhibit on the same day. The centre was set up with Swiss help to train toolmakers and is now part of CSIR-CSIO.",
          credit: "Photographer unknown, 1963, print kept by the centre's alumni", file: "Jawaharlal_Nehru_shown_an_exhibit_at_the_Indo-Swiss_Training_Centre,_Chandigarh,_1963.jpg" }
      ]
    },
    {
      id: "sector17",
      name: "Sector 17: bus stand, cinemas and market",
      lat: 30.7397, lng: 76.7808,
      pin: "photos/neelam-1970s-pin.webp",
      photos: [
        { src: "photos/bus-stand-1960s.webp", w: 873, h: 900, year: "1960s",
          caption: "Buses lined up under the long concrete canopy of the city's bus stand in Sector 17, in its first years. The photo was shared with the title Chandigarh Bus Service, 1960.",
          credit: "Photographer unknown, about 1960", source: "Instagram, chandigarhbackstory", rights: "original owner unknown" },
        { src: "photos/isbt-1960.webp", w: 789, h: 543, year: "about 1960",
          caption: "Buses at the Inter-State Bus Terminus in Sector 17, designed by Aditya Prakash and A.R. Prabhawalkar. The archive dates it about 1960.",
          credit: "Aditya Prakash, about 1960, © Vikramaditya Prakash, Aditya Prakash fonds, ARCH288843", url: "https://www.cca.qc.ca/en/search/details/collection/object/526348", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/sector17-cyclists-1964.webp", w: 584, h: 579, year: "1964",
          caption: "Men cycle along an open road past the half-built blocks of the Sector 17 market.",
          credit: "Jeet Malhotra, 1964, Pierre Jeanneret fonds, ARCH279304", url: "https://www.cca.qc.ca/en/search/details/collection/object/476749", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/sector17-plaza-1960s.webp", w: 967, h: 596, year: "1960s",
          caption: "The Sector 17 plaza busy with cyclists, scooters and parked cars in front of the market blocks.",
          credit: "Aditya Prakash, 1960s, © Vikramaditya Prakash, Aditya Prakash fonds, ARCH283967", url: "https://www.cca.qc.ca/en/search/details/collection/object/514679", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/neelam-1970s.webp", w: 900, h: 501, year: "1970s",
          caption: "Cycle rickshaws wait outside Neelam cinema in Sector 17, with its curved concrete roof and a film poster over the door. Aditya Prakash designed it, and it opened in 1961. The long brick shopping block runs off beside it.",
          credit: "Photographer unknown, about 1970s", source: "found online", rights: "owner unknown" },
        { src: "photos/sector17-shops-1970s.webp", w: 900, h: 613, year: "1970s",
          caption: "Shops under a covered walkway, with brick screen walls on the floors above. Signs read Palace, Britannia Bakers and Bakshi Stores. Most likely Sector 17 market; the exact block is not confirmed.",
          credit: "Photographer unknown, about 1960s–70s", source: "found online", rights: "owner unknown" },
        { src: "photos/kc-cinema-1980s.webp", w: 900, h: 638, year: "1980s",
          caption: "KC cinema in Sector 17, with its tall curved vaulted roof, and a row of Fiats and early Maruti cars parked in front.",
          credit: "Photographer unknown, 1980s", source: "Instagram, chandigarhbackstory", rights: "original owner unknown" }
      ]
    },
    {
      id: "model-school-16",
      name: "Government Model School and a nursery school, Sector 16",
      lat: 30.7471, lng: 76.7740,
      pin: "photos/model-school-16-pin.webp",
      photos: [
        { src: "photos/model-school-16.webp", w: 900, h: 600, year: "1950s–60s",
          caption: "A man touches up the sign of the Government Basic High School while a class sits out on the grass. This is the school now called Government Model School, Sector 16, which opened in 1954 in a building by Pierre Jeanneret's team.",
          credit: "Photographer unknown, about 1950s–60s", source: "Instagram, chandigarhbackstory", rights: "original owner unknown" },
        { src: "photos/nursery-16-1956.webp", w: 667, h: 663, year: "about 1956",
          caption: "A nursery school in Sector 16 by Pierre Jeanneret's team, with its round play wall in front, soon after it was built.",
          credit: "Photographer unknown, about 1956, Pierre Jeanneret fonds, ARCH264701", url: "https://www.cca.qc.ca/en/search/details/collection/object/434466", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "kiran",
      name: "Kiran cinema, Sector 22",
      lat: 30.7342, lng: 76.7757,
      pin: "photos/kiran-recent-pin.webp",
      photos: [
        { src: "photos/kiran-recent.webp", w: 600, h: 400, year: "Recent",
          caption: "Kiran cinema in the middle of Sector 22, one of the city's oldest cinemas, still standing in its first form. This is a recent photo turned black and white, not an old one.",
          credit: "Photographer unknown, recent", source: "found online", rights: "owner unknown" }
      ]
    },
    {
      id: "sukhna",
      name: "Sukhna Lake",
      lat: 30.7421, lng: 76.8188,
      pin: "photos/sukhna-recent-pin.webp",
      photos: [
        { src: "photos/sukhna-boat-1960.webp", w: 803, h: 659, year: "about 1960",
          caption: "Le Corbusier, in hat and bow tie, and Pierre Jeanneret on a pedal boat beside the lake's brick tower.",
          credit: "Suresh Kumar, about 1960, © Suresh Kumar, Pierre Jeanneret fonds, ARCH273761", url: "https://www.cca.qc.ca/en/search/details/collection/object/458435", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/sukhna-child-1960.webp", w: 603, h: 599, year: "1960",
          caption: "A child rows a small boat on the young lake, with the Shivalik hills behind.",
          credit: "Jeet Malhotra, 1960, Pierre Jeanneret fonds, ARCH273764", url: "https://www.cca.qc.ca/en/search/details/collection/object/458438", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/sukhna-recent.webp", w: 900, h: 902, year: "Recent",
          caption: "A boat cuts across Sukhna Lake at dusk, past the watch tower, with the Shivalik hills behind. Le Corbusier had the lake made in 1958 by damming the Sukhna Choe. This is a recent photo, not an old one.",
          credit: "Photographer unknown, recent, with a lecorbusierchandigarh repost mark", source: "Instagram, chandigarhbackstory", rights: "original owner unknown" }
      ]
    },
    {
      id: "sector22-school",
      name: "A school and the Health Centre, Sector 22",
      lat: 30.7330, lng: 76.7722,
      pin: "photos/sector22-school-1960s-pin.webp",
      photos: [
        { src: "photos/sector22-school-1960s.webp", w: 678, h: 666, year: "1960s",
          caption: "A girl climbs a slide in front of the school's brick wall, decorated with a sum in raised letters. The pin sits in Sector 22; the exact building is not confirmed.",
          credit: "Photographer unknown, 1960s, Pierre Jeanneret fonds, ARCH266145", url: "https://www.cca.qc.ca/en/search/details/collection/object/438028", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/health-centre-22-1956.webp", w: 577, h: 508, year: "about 1956",
          caption: "Part of the Sector 22 Health Centre, designed by Jane Drew, with its curved concrete canopy and a new flower bed in front.",
          credit: "Jeet Malhotra, about 1956, Pierre Jeanneret fonds, ARCH264693", url: "https://www.cca.qc.ca/en/search/details/collection/object/434458", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "architects-office",
      name: "Architects' Office, Sector 19 (now the Le Corbusier Centre)",
      lat: 30.7298, lng: 76.7995,
      pin: "photos/architects-office-1953-pin.webp",
      photos: [
        { src: "photos/architects-office-1953.webp", w: 625, h: 634, year: "about 1953",
          caption: "The Capital Project team outside their office, with Jane Drew (back row, second from left) and Maxwell Fry (back row, second from right) in front of drawings of the city plan.",
          credit: "Photographer unknown, about 1953, Pierre Jeanneret fonds, ARCH402445", url: "https://www.cca.qc.ca/en/search/details/collection/object/509338", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "chandi-temple",
      name: "Chandi Mandir, near Panchkula",
      lat: 30.7443, lng: 76.9006,
      pin: "photos/chandi-temple-1960-pin.webp",
      photos: [
        { src: "photos/chandi-temple-1960.webp", w: 608, h: 633, year: "about 1960",
          caption: "The old temple of the goddess Chandi, after which the city is named.",
          credit: "Aditya Prakash, about 1960, © Vikramaditya Prakash, Aditya Prakash fonds, ARCH288850", url: "https://www.cca.qc.ca/en/search/details/collection/object/526355", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "pgimer",
      name: "PGI hospital (PGIMER), Sector 12",
      lat: 30.7611, lng: 76.7749,
      pin: "photos/pgimer-1965-pin.webp",
      photos: [
        { src: "photos/pgimer-1965.webp", w: 582, h: 510, year: "1965",
          caption: "The new blocks of the Postgraduate Institute hospital across an open lawn, one of them still in scaffolding.",
          credit: "Jeet Malhotra, 1965, Pierre Jeanneret fonds, ARCH279305", url: "https://www.cca.qc.ca/en/search/details/collection/object/476750", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "govt-college-11",
      name: "Government College for Girls, Sector 11",
      lat: 30.7561, lng: 76.7811,
      pin: "photos/govt-college-11-1961-pin.webp",
      photos: [
        { src: "photos/govt-college-11-1961.webp", w: 666, h: 663, year: "about 1961",
          caption: "The women's college in Sector 11, designed by Maxwell Fry, standing alone on bare ground under a big sky.",
          credit: "Photographer unknown, about 1961, Pierre Jeanneret fonds, ARCH264705", url: "https://www.cca.qc.ca/en/search/details/collection/object/434470", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "sector26-school",
      name: "Higher Secondary School, Sector 26",
      lat: 30.7222, lng: 76.8142,
      pin: "photos/sector26-school-1953-pin.webp",
      photos: [
        { src: "photos/sector26-school-1953.webp", w: 579, h: 584, year: "1953",
          caption: "The stone-walled porch of the new higher secondary school in Sector 26, with a pointed opening at the back. The pin sits in Sector 26; the exact building is not confirmed.",
          credit: "Pierre Jeanneret, 1953, Pierre Jeanneret fonds, ARCH279320", url: "https://www.cca.qc.ca/en/search/details/collection/object/476765", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "jan-marg",
      name: "Jan Marg, the road to the Capitol",
      lat: 30.7514, lng: 76.7923,
      pin: "photos/jan-marg-1960-pin.webp",
      photos: [
        { src: "photos/capitol-road-1952.webp", w: 623, h: 653, year: "1952–53",
          caption: "The first road towards the Capitol, still only tyre tracks in the dust, with the Shivalik hills ahead. This road became Jan Marg. The pin marks Jan Marg; the exact spot of the photo is not known.",
          credit: "Jeet Malhotra, 1952–53, Pierre Jeanneret fonds, ARCH264697", url: "https://www.cca.qc.ca/en/search/details/collection/object/434462", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/jan-marg-1960.webp", w: 657, h: 445, year: "about 1960",
          caption: "Cyclists and a cycle rickshaw on the finished Jan Marg, lined with tall street lamps.",
          credit: "Aditya Prakash, about 1960, © Vikramaditya Prakash, Aditya Prakash fonds, ARCH288848", url: "https://www.cca.qc.ca/en/search/details/collection/object/526353", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "madhya-marg",
      name: "Madhya Marg",
      lat: 30.7397, lng: 76.7917,
      pin: "photos/madhya-marg-1960-pin.webp",
      photos: [
        { src: "photos/madhya-marg-1960.webp", w: 663, h: 451, year: "about 1960",
          caption: "Scooters, cars and a cart on Madhya Marg, one of the city's main avenues, with its double row of street lamps down the middle.",
          credit: "Aditya Prakash, about 1960, © Vikramaditya Prakash, Aditya Prakash fonds, ARCH288847", url: "https://www.cca.qc.ca/en/search/details/collection/object/526352", source: "Canadian Centre for Architecture, Montréal", rights: "" }
      ]
    },
    {
      id: "museum",
      name: "Government Museum and Art Gallery, Sector 10",
      lat: 30.7489, lng: 76.7874,
      pin: "photos/museum-1989-pin.webp",
      photos: [
        { src: "photos/museum-1967.webp", w: 584, h: 576, year: "1967",
          caption: "The newly finished museum and art gallery seen across open, unpaved ground, with a tall sculptural structure standing beside it.",
          credit: "Jeet Malhotra, 1967, Pierre Jeanneret fonds, ARCH402390", url: "https://www.cca.qc.ca/en/search/details/collection/object/509283", source: "Canadian Centre for Architecture, Montréal", rights: "" },
        { src: "photos/museum-1989.webp", w: 900, h: 613, year: "1989",
          caption: "Le Corbusier's museum and art gallery in Sector 10, its brick walls raised on concrete stilts, seen across the paved forecourt.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045209, CC BY-SA 4.0", file: "SIK_03-045209",
          url: "https://doi.org/10.3932/ethz-a-000786159", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" }
      ]
    },
    {
      id: "gandhi-bhawan",
      name: "Panjab University, Sector 14",
      lat: 30.7619, lng: 76.7714,
      pin: "photos/gandhi-bhawan-1989-pin.webp",
      photos: [
        { src: "photos/gandhi-bhawan-1960s.webp", w: 900, h: 472, year: "1960s",
          caption: "Students cross the open ground in front of Gandhi Bhawan, its pointed roofs new against the sky, with the university's other new buildings behind. The words printed on the photo were on it when it was shared.",
          credit: "Photographer unknown, about 1960s, with a facebook.com/davc10 mark", source: "Instagram, chandigarhbackstory", rights: "original owner unknown" },
        { src: "photos/gandhi-bhawan-1989.webp", w: 900, h: 600, year: "1989",
          caption: "Pierre Jeanneret's Gandhi Bhawan, standing in its pool on the Panjab University campus.",
          credit: "Hartmut Schmidt, 1989, CC BY-SA 4.0", file: "Gandhi_Bhawan_at_Chandigarh,_India,_1989,_currently_digitized.jpg",
          licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/pu-admin-1989.webp", w: 900, h: 613, year: "1989",
          caption: "The university's administration block, a few minutes' walk from Gandhi Bhawan.",
          credit: "Hans-Peter Bärtschi, Feb 1989, ETH Library Zurich, Image Archive / SIK_03-045199, CC BY-SA 4.0", file: "SIK_03-045199",
          url: "https://doi.org/10.3932/ethz-a-000786149", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" },
        { src: "photos/gandhi-bhawan-1992.webp", w: 900, h: 613, year: "1992",
          caption: "Gandhi Bhawan at dusk, reflected in its pool.",
          credit: "Hans-Peter Bärtschi, Feb 1992, ETH Library Zurich, Image Archive / SIK_03-045457, CC BY-SA 4.0", file: "SIK_03-045457",
          url: "https://doi.org/10.3932/ethz-a-000795346", source: "ETH Library E-Pics", licence: "https://creativecommons.org/licenses/by-sa/4.0/" }
      ]
    }
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const commons = f => "https://commons.wikimedia.org/wiki/File:" + encodeURI(f);

  /* The card for one place, showing photo i. */
  function cardHTML(place, i) {
    const p = place.photos[i], n = place.photos.length;
    return `<div class="photo-card" data-place="${place.id}" data-i="${i}">` +
      `<button class="photo-frame" type="button" aria-label="See this photo full screen">` +
        `<img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(place.name)}, ${p.year}"></button>` +
      `<div class="photo-text">` +
        `<p class="photo-year">${p.year}</p>` +
        `<p class="photo-title">${esc(place.name)}</p>` +
        `<p class="photo-caption">${esc(p.caption)}</p>` +
        `<p class="photo-credit">${esc(p.credit)}</p>` +
      `</div>` +
        (n > 1 ? `<div class="photo-nav">` +
          `<button type="button" class="photo-step" data-step="-1" aria-label="Earlier photo"${i === 0 ? " disabled" : ""}>&#8249;</button>` +
          `<span>${i + 1} of ${n}</span>` +
          `<button type="button" class="photo-step" data-step="1" aria-label="Later photo"${i === n - 1 ? " disabled" : ""}>&#8250;</button>` +
        `</div>` : "") +
      `</div>`;
  }

  const pinIcon = place => L.divIcon({
    className: "photo-pin",
    html: `<span class="photo-pin-img" style="background-image:url('${place.pin}')"></span>` +
          (place.photos.length > 1 ? `<span class="photo-pin-count" aria-hidden="true">${place.photos.length}</span>` : ""),
    iconSize: [48, 48], iconAnchor: [24, 24], popupAnchor: [0, -22]
  });

  const popupOpts = { className: "photo-popup", maxWidth: 300, minWidth: 260,
                      autoPanPaddingTopLeft: [16, 110], autoPanPaddingBottomRight: [16, 120] };
  const markers = PLACES.map(place =>
    L.marker([place.lat, place.lng], { icon: pinIcon(place), alt: place.name, title: place.name, riseOnHover: true, zIndexOffset: 500 })
     .bindPopup(cardHTML(place, 0), popupOpts)
     .on("add", e => {
       const el = e.target.getElement();
       if (el) el.setAttribute("aria-label", `${place.name}, ${place.photos.length} old photo${place.photos.length > 1 ? "s" : ""}`);
     }));
  const photoLayer = L.layerGroup(markers).addTo(map);

  /* Prev / next inside a card, and the full-screen view. */
  const viewer = document.createElement("div");
  viewer.className = "photo-viewer"; viewer.hidden = true;
  viewer.setAttribute("role", "dialog"); viewer.setAttribute("aria-modal", "true"); viewer.setAttribute("aria-label", "Photo");
  viewer.innerHTML = '<button type="button" class="photo-viewer-close" aria-label="Close">&times;</button>' +
                     '<img alt=""><p class="photo-viewer-caption"></p>';
  document.body.appendChild(viewer);
  const closeViewer = () => { viewer.hidden = true; };
  viewer.addEventListener("click", closeViewer);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) closeViewer(); });

  document.addEventListener("click", e => {
    const card = e.target.closest && e.target.closest(".photo-card");
    if (!card) return;
    const place = PLACES.find(p => p.id === card.dataset.place);
    const i = +card.dataset.i;
    const step = e.target.closest(".photo-step");
    if (step) {
      const j = Math.max(0, Math.min(place.photos.length - 1, i + +step.dataset.step));
      const m = markers[PLACES.indexOf(place)];
      m.setPopupContent(cardHTML(place, j));
      m.getPopup().update();
      return;
    }
    if (e.target.closest(".photo-frame")) {
      const p = place.photos[i];
      viewer.querySelector("img").src = p.src;
      viewer.querySelector("img").alt = `${place.name}, ${p.year}`;
      viewer.querySelector(".photo-viewer-caption").textContent = `${p.year} · ${place.name} · ${p.credit}`;
      viewer.hidden = false;
      viewer.querySelector(".photo-viewer-close").focus();
    }
  });

  /* "Old photos" switch beside "The villages", on by default. */
  const chips = document.getElementById("toggleVillages")?.parentElement;
  if (chips) {
    const chip = document.createElement("button");
    chip.className = "chip"; chip.id = "togglePhotos"; chip.type = "button";
    chip.setAttribute("aria-pressed", "true"); chip.textContent = "Old photos";
    chip.addEventListener("click", () => {
      const on = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(on));
      on ? photoLayer.addTo(map) : map.removeLayer(photoLayer);
    });
    chips.insertBefore(chip, document.getElementById("toggleSatellite"));
  }

  /* Credits, inside "Sources and credits". */
  const lines = PLACES.flatMap(pl => pl.photos.map(p =>
    `${esc(pl.name)}, ${p.year}: ${esc(p.credit)}, ` +
    (p.url || p.file
      ? `<a href="${p.url || commons(p.file)}" target="_blank" rel="noopener">${esc(p.source || "Wikimedia Commons")}</a>`
      : esc(p.source || "")) +
    (p.licence ? `, <a href="${p.licence}" target="_blank" rel="noopener">licence</a>`
      : p.rights !== undefined ? (p.rights ? ", " + esc(p.rights) : "")
      : ", public domain in India")));
  const credit = document.createElement("p");
  credit.className = "cy-photo-credits photo-credits";
  credit.id = "photoCredits";
  credit.innerHTML = "Old photos: " + lines.join("; ") + ". Cropped and resized.";
  const fold = document.querySelector("#cyCredits .cy-credits-body") || document.getElementById("credit");
  if (fold) fold.appendChild(credit);

  /* Styles */
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "photos/photos.css?v=2";
  document.head.appendChild(css);
})();
