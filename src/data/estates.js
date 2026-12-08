const plotAmenities = ["Estate gate", "Portable water (industrial boreholes)", "CCTV", "Solar streetlights", "Estate car park", "Perimeter fence", "Intra-estate road network", "Green and recreational area", "Estate security personnel", "Drainage system", "Estate shopping mall"];
const unitAmenities = ["Approved title (CofO and RofO) and building approval", "Perimeter fence", "24-hour security", "Adequate water supply", "Street light", "Recreational area", "Asphalt road network", "Shopping mall", "Security post", "Power supply", "Landscaped perimeter wall"];
const apoTafyi = [
  { size: "300 sqm", type: "4-bedroom terrace duplex with BQ", price: "₦20m" },
  { size: "400 sqm", type: "5-bedroom semi-detached duplex with BQ", price: "₦25m" },
  { size: "500 sqm", type: "5-bedroom fully-detached duplex with BQ", price: "₦30m" },
];
const karshi = [
  { size: "300 sqm", type: "3-bedroom semi-detached bungalow", price: "₦4m" },
  { size: "400 sqm", type: "4-bedroom bungalow with penthouse", price: "₦4.5m" },
  { size: "500 sqm", type: "5-bedroom fully-detached duplex with BQ", price: "₦5m" },
];
export const ESTATES = [
  { slug: "fidelity-phase-1", name: "Fidelity Estate Phase 1", location: "Karshi, Abuja", state: "Abuja", kind: "plot", tagline: "Built on trust. Designed for tomorrow.", options: karshi, amenities: plotAmenities },
  { slug: "fidelity-annex", name: "Fidelity Annex Estate", location: "Karshi, Abuja", state: "Abuja", kind: "plot", tagline: "Private. Secure. Perfectly positioned.", options: karshi, amenities: plotAmenities },
  { slug: "fidelity-phase-2", name: "Fidelity Estate Phase 2", location: "Karshi, Abuja", state: "Abuja", kind: "plot", tagline: "The next chapter of trusted living.", amenities: plotAmenities,
    options: [{ size: "300 sqm", type: "2/3-bedroom semi-detached bungalow", price: "₦4m" }, { size: "500 sqm", type: "4-bedroom bungalow with penthouse", price: "₦5m" }, { size: "500 sqm", type: "5-bedroom fully-detached duplex with BQ", price: "₦5m" }] },
  { slug: "keystone", name: "Keystone Estate", location: "Ketti-Kabusa, Abuja", state: "Abuja", kind: "plot", tagline: "The foundation of confident living.",
    note: "Close to Sunnyvale Homes and the African Medical Centre of Excellence, Kabusa. Suited to living, rental income or long-term land banking.",
    options: [{ size: "250 sqm", type: "4-bedroom terrace duplex", price: "₦8.5m" }, { size: "350 sqm", type: "5-bedroom semi-detached duplex", price: "₦12m" }, { size: "400 sqm", type: "4-bedroom fully-detached duplex", price: "₦15m" }, { size: "500 sqm", type: "5-bedroom fully-detached duplex with BQ", price: "₦18m" }],
    amenities: ["FCDA-approved title and building approval", "CofO and RofO", "Buy and build: start construction immediately", ...plotAmenities] },
  { slug: "access", name: "Access Estate", location: "Apo Tafyi (Apo Hilltop City), Abuja", state: "Abuja", kind: "plot", tagline: "Where smart living meets everyday comfort.", options: apoTafyi, amenities: plotAmenities },
  { slug: "diamond", name: "Diamond Estate", location: "Apo Tafyi (Apo Hilltop City), Abuja", state: "Abuja", kind: "plot", tagline: "Refined living, crafted to shine.", options: apoTafyi, amenities: plotAmenities },
  { slug: "green-city", name: "Green City Estate", location: "Wasa, Apo District, Abuja", state: "Abuja", kind: "unit", tagline: "Where comfort, nature and community thrive.", amenities: unitAmenities,
    options: [{ type: "2-bedroom block of flats", price: "₦60m" }, { type: "3-bedroom block of flats", price: "₦75m" }, { type: "3-bedroom terrace duplex", price: "₦95m" }, { type: "4-bedroom terrace duplex", price: "₦115m" }] },
  { slug: "gateway", name: "FHA Gateway Estate", location: "Ofada-Owode, Ogun State", state: "Ogun", kind: "unit", tagline: "Easy mortgage financing.", amenities: unitAmenities,
    options: [{ type: "2-bedroom terrace", price: "₦65m" }, { type: "3-bedroom terrace", price: "₦85m" }] },
];
export const bySlug = (s) => ESTATES.find((e) => e.slug === s);
