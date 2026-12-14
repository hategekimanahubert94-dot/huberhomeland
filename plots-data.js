
/* =========================================
   UBERSPACE - PROPERTY DATA
   No external/Unsplash fallback images
========================================= */


/* 1. Gukora gallery y'amafoto ya buri kibanza */
function createFolderGallery(prefix) {
  /* Use only photos that are present in the uploaded website folder. */
  const photoCounts = {
    "bsr-02": 4, "bsr-06": 4, "bsr-08": 4, "bsr-09": 4,
    "bsr-12": 4, "bsr-14": 4, "bsr-16": 4, "bsr-17": 4,
    "bsr-18": 4, "bsr-22": 4, "bsr-24": 4, "bsr-25": 4,
    "bsr-26": 4, "bsr-27": 4, "bsr-28": 4
  };
  const count = photoCounts[prefix] || 5;
  return Array.from({ length: count }, (_, index) => ({
    local: `images/${prefix}-${index + 1}.jpg`
  }));
}


/* 2. Amakuru y'ibibanza 30 */
const rawPlots30 = [

  { id: "bsr-01", prefix: "bsr-01", name: "Plot for sale - Kicukiro, Kanombe", loc: "Kicukiro", sector: "Kanombe", area: "Kanombe, Kicukiro", category: "Plot / Land", zoning: "Residential", size: "696 m²", type: "sale", price: "100,000,000 RWF", description: "Ikibanza kigurishwa giherereye muri Kicukiro, Kanombe. Gifite aho giherereye heza kandi horoshye kugeraho." },

  { id: "bsr-02", prefix: "bsr-02", name: "Plot for sale - Kamonyi, Runda, Muganza", loc: "Kamonyi", sector: "Runda", area: "Muganza, Runda", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "27,000,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Kamonyi, Umurenge wa Runda, Akagari ka Muganza." },

  { id: "bsr-03", prefix: "bsr-03", name: "Land For Sale - Kamonyi, Runda, Ruyenzi", loc: "Kamonyi", sector: "Runda", area: "Ruyenzi, Runda", category: "Plot / Land", zoning: "Residential / Mixed", size: "Available on request", type: "sale", price: "60,000,000 RWF", description: "Ubutaka bugurishwa mu gace ka Ruyenzi (Runda, Kamonyi), hafi y'ibikorwa remezo n'imihanda." },

  { id: "bsr-04", prefix: "bsr-04", name: "Plot For Sale - Gicumbi, Rutare, Nkoto", loc: "Gicumbi", sector: "Rutare", area: "Nkoto, Rutare", category: "Plot / Land", zoning: "Residential / Land", size: "Available on request", type: "sale", price: "300,000,000 RWF", description: "Ikibanza kinini kigurishwa mu Karere ka Gicumbi, Umurenge wa Rutare, Akagari ka Nkoto." },

  { id: "bsr-05", prefix: "bsr-05", name: "Kicukiro, Kanombe, Busanza", loc: "Kicukiro", sector: "Kanombe", area: "Karama, Kanombe", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "7000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Kanombe, Karama. Kiri mu gace gituwe neza." },

  { id: "bsr-06", prefix: "bsr-06", name: "Kicukiro, Kanombe, Busanza", loc: "Kicukiro", sector: "Kanombe", area: "Busanza, Kanombe", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "35,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Kanombe, Busanza." },

  { id: "bsr-07", prefix: "bsr-07", name: "Bugesera, Nyamata, Kanazi", loc: "Bugesera", sector: "Nyamata", area: "Kanazi, Nyamata", category: "Plot / Land", zoning: "Residential / Investment", size: "Available on request", type: "sale", price: "10,000,000 RWF", description: "Ikibanza kigurishwa muri Bugesera, Nyamata, Akagari ka Kanazi." },

  { id: "bsr-08", prefix: "bsr-08", name: "Bugesera, Kamabuye, Tunda", loc: "Bugesera", sector: "Kamabuye", area: "Kamabuye, Nyamata", category: "Plot / Land", zoning: "Agriculture", size: "1.6 ha", type: "sale", price: "70,000,000 RWF", description: "Hafi y' Umurenge wa Kamabuye." },

  { id: "bsr-09", prefix: "bsr-09", name: "Nyarugenge, Kigali, Mwendo", loc: "Nyarugenge", sector: "Mwendo", area: "Mwendo, Kigali", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "30,000,000 RWF", description: "Ikibanza kigurishwa muri Nyarugenge, Mwendo." },

  { id: "bsr-10", prefix: "bsr-10", name: "Kamonyi, Runda, Ruyenzi", loc: "Kamonyi", sector: "Runda", area: "Ruyenzi, Runda", category: "Plot / Land", zoning: "Residential / Mixed", size: "Available on request", type: "sale", price: "100,000,000 RWF", description: "Ikibanza kigurishwa muri Kamonyi, Runda, Ruyenzi." },

  { id: "bsr-11", prefix: "bsr-11", name: "Plot with houses in Kicukiro, Nyanza, Nyarurama", loc: "Kicukiro", sector: "Nyanza", area: "Nyarurama, Nyanza", category: "Plot with Houses", zoning: "Residential", size: "Available on request", type: "sale", price: "150,000,000 RWF", description: "Ikibanza gifite amazu kigurishwa muri Kicukiro, Nyanza, Nyarurama." },

  { id: "bsr-12", prefix: "bsr-12", name: "Kamonyi, Runda, Kabagesera", loc: "Kamonyi", sector: "Runda", area: "Kabagesera, Runda", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "9,000,000 RWF", description: "Ikibanza kigurishwa muri Kamonyi, Runda, Kabagesera." },

  { id: "bsr-13", prefix: "bsr-13", name: "Gasabo, Kimironko, Kibagabaga", loc: "Gasabo", sector: "Kimironko", area: "Kibagabaga, Kimironko", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "165,000,000 RWF", description: "Ikibanza kigurishwa muri Gasabo, Kimironko, Kibagabaga, mu gace gituwe neza kandi koroshye kugeraho." },

  { id: "bsr-14", prefix: "bsr-14", name: "KICUKIRO, KIGARAMA, BWERANKORI", loc: "Kicukiro", sector: "Kigarama", area: "Bwerankori, Kigarama", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "41,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Kigarama, Bwerankori." },

  { id: "bsr-15", prefix: "bsr-15", name: "Huye, Mbazi, Gatobotobo", loc: "Huye", sector: "Mbazi", area: "Gatobotobo, Mbazi", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "80,000,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Huye, Umurenge wa Mbazi, Gatobotobo." },

  { id: "bsr-16", prefix: "bsr-16", name: "Kicukiro, Gatenga, Nyanza", loc: "Kicukiro", sector: "Gatenga", area: "Nyanza, Gatenga", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "45,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Gatenga, Nyanza." },

  { id: "bsr-17", prefix: "bsr-17", name: "Kicukiro, Masaka, Gako", loc: "Kicukiro", sector: "Masaka", area: "Gako, Masaka", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "24,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Masaka, Gako." },

  { id: "bsr-18", prefix: "bsr-18", name: "Kicukiro, Kanombe, Karama (60M)", loc: "Kicukiro", sector: "Kanombe", area: "Karama, Kanombe", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "60,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Kanombe, Karama." },

  { id: "bsr-19", prefix: "bsr-19", name: "Rwamagana, Rubona, Karambi", loc: "Rwamagana", sector: "Rubona", area: "Karambi, Rubona", category: "Plot / Land", zoning: "Residential / Investment", size: "Available on request", type: "sale", price: "150,000,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Rwamagana, Umurenge wa Rubona, Karambi." },

  { id: "bsr-20", prefix: "bsr-20", name: "Kamonyi, Runda, Muganza (16M)", loc: "Kamonyi", sector: "Runda", area: "Muganza, Runda", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "16,000,000 RWF", description: "Ikibanza kigurishwa muri Kamonyi, Runda, Muganza." },

  { id: "bsr-21", prefix: "bsr-21", name: "Kicukiro, Kanombe, Nyarugunga", loc: "Kicukiro", sector: "Kanombe", area: "Nyarugunga, Kanombe", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "65,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Kanombe, Nyarugunga." },

  { id: "bsr-22", prefix: "bsr-22", name: "Kicukiro, Masaka, Rusheshe", loc: "Kicukiro", sector: "Masaka", area: "Rusheshe, Masaka", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "8,000,000 RWF", description: "Ikibanza kigurishwa muri Kicukiro, Masaka, Rusheshe." },

  { id: "bsr-23", prefix: "bsr-23", name: "Rwamagana, Muhazi", loc: "Rwamagana", sector: "Muhazi", area: "Muhazi, Rwamagana", category: "Plot / Land", zoning: "Residential / Leisure", size: "Available on request", type: "sale", price: "6,900,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Rwamagana, Umurenge wa Muhazi." },

  { id: "bsr-24", prefix: "bsr-24", name: "Kirehe, Kirehe, Nyabikokora", loc: "Kirehe", sector: "Kirehe", area: "Nyabikokora, Kirehe", category: "Plot / Land", zoning: "Residential / Land", size: "Available on request", type: "sale", price: "6,000,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Kirehe, Nyabikokora." },

  { id: "bsr-25", prefix: "bsr-25", name: "4 plots Bugesera, Nyamata, Murama", loc: "Bugesera", sector: "Nyamata", area: "Murama, Nyamata", category: "Plot / Land", zoning: "Residential / Investment", size: "4 Plots", type: "sale", price: "8,000,000 RWF", description: "Ibibanza 4 bigurishwa muri Bugesera, Nyamata, Akagari ka Murama." },

  { id: "bsr-26", prefix: "bsr-26", name: "Nyarugenge, Mageragere, Nyarurenzi", loc: "Nyarugenge", sector: "Mageragere", area: "Nyarurenzi, Mageragere", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "25,000,000 RWF", description: "Ikibanza kigurishwa muri Nyarugenge, Mageragere, Nyarurenzi." },

  { id: "bsr-27", prefix: "bsr-27", name: "Gatsibo, Kiziguro, Ndatemwa", loc: "Gatsibo", sector: "Kiziguro", area: "Ndatemwa, Kiziguro", category: "Plot / Land", zoning: "Residential / Land", size: "Available on request", type: "sale", price: "9,900,000 RWF", description: "Ikibanza kigurishwa mu Karere ka Gatsibo, Kiziguro, Ndatemwa." },

  { id: "bsr-28", prefix: "bsr-28", name: "Bugesera, Nyamata, Kayumba", loc: "Bugesera", sector: "Nyamata", area: "Kayumba, Nyamata", category: "Plot / Land", zoning: "Residential / Investment", size: "Available on request", type: "sale", price: "450,000,000 RWF", description: "Ikibanza kinini kigurishwa muri Bugesera, Nyamata, Akagari ka Kayumba." },

  { id: "bsr-29", prefix: "bsr-29", name: "Residential plot for sale, Kicukiro – Kanombe, Busanza (327 m²)", loc: "Kicukiro", sector: "Kanombe", area: "Busanza, Kanombe", category: "Plot / Land", zoning: "Residential", size: "327 m²", type: "sale", price: "33,000,000 RWF", description: "Ikibanza cyo guturwamo kigurishwa muri Kicukiro, Kanombe, Busanza (327 m²)." },

  { id: "bsr-30", prefix: "bsr-30", name: "Gasabo, Ndera, Kibenga", loc: "Gasabo", sector: "Ndera", area: "Kibenga, Ndera", category: "Plot / Land", zoning: "Residential", size: "Available on request", type: "sale", price: "25,000,000 RWF", description: "Ikibanza kigurishwa muri Gasabo, Ndera, Akagari ka Kibenga." }

];


/* 3. Ibibanza byose bya UberSpace */
const UBERSPACE_PLOTS = [

  {
    id: "kanombe-karama",
    name: "Plot for Sale - Kanombe Karama",
    loc: "Kicukiro",
    sector: "Kanombe",
    area: "Karama, Kanombe",
    category: "Plot / Land",
    zoning: "Residential",
    size: "342 m²",
    type: "sale",
    price: "35,000,000 RWF (Negotiable)",

    gallery: [1, 2, 3, 4, 5, 6].map(n => ({
      local: `images/plot${n}.jpg`
    })),

    description: "Ikibanza giherereye i Kicukiro, Kanombe, Karama (342 m², UPI: 1/03/05/03/12662).amashanyarazi, icyangombwa cyo kubaka n'umuhanda wa kaburimbo hafi."
  },

  ...rawPlots30.map(p => ({
    ...p,
    gallery: createFolderGallery(p.prefix)
  }))

];


/* 4. Guhuza ibibanza byashyizweho na Post Property
      n'ibibanza biri muri JavaScript */

function getAllUberSpaceProperties() {

  let saved = [];

  try {

    saved = JSON.parse(
      localStorage.getItem("uberSpaceProperties") || "[]"
    );

    if (!Array.isArray(saved)) {
      saved = [];
    }

  } catch (err) {

    console.error("Error reading saved properties:", err);
    saved = [];

  }

  const normalizedSaved = saved.map(item => {

    let gallery = [];

    if (Array.isArray(item.gallery) && item.gallery.length > 0) {

      gallery = item.gallery.map(photo => {

        if (typeof photo === "string") {
          return { local: photo };
        }

        return {
          local: photo?.local || ""
        };

      });

    } else if (item.img) {

      gallery = [{ local: item.img }];

    }

    return {
      ...item,
      gallery
    };

  });

  const all = [
    ...normalizedSaved,
    ...UBERSPACE_PLOTS
  ];

  try {

    localStorage.setItem(
      "uberSpaceAllProperties",
      JSON.stringify(all)
    );

  } catch (err) {

    console.error("Could not save all properties:", err);

  }

  return all;

}


/* 5. Gushyira ifoto ku rubuga
      Nta foto yo hanze izakoreshwa */

function attachFolderImage(imgElement, photoObj) {

  if (!imgElement) {
    return;
  }

  const photo = typeof photoObj === "string"
    ? { local: photoObj }
    : photoObj;

  const imagePath = photo?.local || "";

  /* Niba nta foto ihari, ntihagaragazwe indi foto */
  if (!imagePath) {

    imgElement.removeAttribute("src");
    imgElement.style.display = "none";
    return;

  }

  imgElement.style.display = "";

  imgElement.onerror = function () {

    /* Ifoto itabonetse: yihishe, nta Unsplash */
    this.onerror = null;
    this.removeAttribute("src");
    this.style.display = "none";

    console.warn(
      "UberSpace image not found:",
      imagePath
    );

  };

  imgElement.src = imagePath;

}
