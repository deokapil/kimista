// All editable copy lives here. Items marked TODO are placeholders.

export const site = {
  name: "Kimista Pharmaceuticals Pvt. Ltd.",
  tagline: "Revive… Replenish",
  // TODO: replace with real contact details
  address: [
    "Kimista Pharmaceuticals Private Limited",
    "C-222, Park Town Commercial Complex",
    "Aditya World City",
    "Ghaziabad",
    "Uttar Pradesh - 201002.",
  ],
  email: "kimistapharmaceuticals@gmail.com",
  phone: "+91 9899487358",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const trust = [
  "Founded by pharma professionals",
  "Focused on skin and hair",
  "Doctor-first approach",
  "Quality assured",
];

export type Zone = "surface" | "follicle" | "dermis";

export const areas: {
  zone: Zone;
  title: string;
  where: string;
  blurb: string;
  conditions: string[];
}[] = [
  {
    zone: "surface",
    title: "Skin surface",
    where: "Epidermis",
    blurb:
      "Where most patients first notice a problem. Care that works on the outer layers of the skin.",
    conditions: ["Acne", "Pigmentation", "Fungal infections", "Dryness"],
  },
  {
    zone: "follicle",
    title: "Hair and scalp",
    where: "Hair follicle",
    blurb:
      "Solutions for the follicle and the scalp around it, from daily care to targeted treatment.",
    conditions: ["Hair fall", "Dandruff", "Scalp irritation"],
  },
  {
    zone: "dermis",
    title: "Deeper skin concerns",
    where: "Dermis",
    blurb:
      "Chronic and inflammatory conditions that need consistent, doctor-guided management.",
    conditions: ["Eczema", "Psoriasis", "Itching", "Sensitive skin"],
  },
];

// TODO: replace with the real portfolio (names, images, detail pages)
export const products: {
  name: string;
  category: string;
  form: "tube" | "bottle" | "jar";
  blurb: string;
}[] = [
  {
    name: "Acne gel",
    category: "Acne care",
    form: "tube",
    blurb: "Topical care for acne-prone skin.",
  },
  {
    name: "Depigmenting cream",
    category: "Pigmentation",
    form: "tube",
    blurb: "Targeted care for uneven skin tone.",
  },
  {
    name: "Hair-growth serum",
    category: "Hair care",
    form: "bottle",
    blurb: "Daily scalp support for thinning hair.",
  },
  {
    name: "Antifungal cream",
    category: "Antifungal",
    form: "tube",
    blurb: "Treatment for common fungal skin infections.",
  },
  {
    name: "Medicated shampoo",
    category: "Scalp care",
    form: "bottle",
    blurb: "Helps control dandruff and scalp irritation.",
  },
  {
    name: "Barrier moisturiser",
    category: "Emollients",
    form: "jar",
    blurb: "Restores comfort to dry, sensitive skin.",
  },
];

export const approach = [
  {
    title: "We start with the dermatologist’s question",
    text: "Every product begins with what doctors tell us their patients need for skin and hair concerns.",
  },
  {
    title: "Skin and hair, nothing else",
    text: "A focused portfolio keeps our expertise deep and our conversations with doctors relevant.",
  },
  {
    title: "Made to be prescribed with confidence",
    text: "Consistent quality and clear product information, so doctors can recommend with certainty.",
  },
];
