export const charity = {
  name: "NIDA Community Services UK",
  shortName: "NIDA CS UK",
  number: "1187310",
  email: "info@nidaservices.org.uk",
  founded: 2018,
  address: "United Kingdom",
  tagline: "A moment of kindness, a lifetime of change.",
  bank: {
    accountName: "NIDA Community Services UK",
    accountNumber: "6200 1500",
    accountNumberCopy: "62001500",
    bank: "HSBC",
    sortCode: "40-19-17",
  },
  nisab: {
    asOf: "9 March 2025",
    goldGrams: "87.48g",
    goldTolas: "7.5 tolas",
    goldGbp: 6337.92,
    silverGrams: "612.36g",
    silverTolas: "52.5 tolas",
    silverGbp: 495.96,
  },
} as const;

export type Appeal = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  reference: string;
  image: string;
  body: string[];
};

export const gallery = [
  { src: "/media/gallery-1.webp", alt: "Photograph from the NIDA CS UK website" },
  { src: "/media/gallery-2.webp", alt: "Photograph from the NIDA CS UK website" },
  { src: "/media/gallery-3.webp", alt: "Photograph from the NIDA CS UK website" },
  { src: "/media/gallery-4.webp", alt: "Photograph from the NIDA CS UK website" },
  { src: "/media/gallery-5.webp", alt: "Photograph from the NIDA CS UK website" },
  { src: "/media/gallery-6.webp", alt: "Photograph from the NIDA CS UK website" },
] as const;

export const appeals: Appeal[] = [
  {
    slug: "ramadan-appeal",
    title: "Ramadan appeal 2025",
    kicker: "Ramadan",
    summary:
      "This Ramadan, support our vital work. Your generous donations provide essential aid and hope to those in need.",
    reference: "Ramadan 2025",
    image: "/media/appeal-ramadan.png",
    body: [
      "This Ramadan, support our vital work. Your generous donations provide essential aid and hope to those in need.",
      "Use the reference Ramadan 2025 on your transfer so the gift is tied to this appeal. NIDA CS UK traces each contribution through its Golden Thread system.",
    ],
  },
  {
    slug: "self-employment",
    title: "Self-employment support",
    kicker: "Livelihoods",
    summary:
      "Empower entrepreneurs. Donate to our self-employment programme, providing resources for sustainable growth.",
    reference: "Self employment",
    image: "/media/appeal-livelihood.png",
    body: [
      "Empower entrepreneurs. Donations to the self-employment programme provide resources for sustainable growth.",
      "Mention Self employment as the payment reference so the charity can trace the gift to this project.",
    ],
  },
  {
    slug: "build-a-home",
    title: "Build a home",
    kicker: "Homes",
    summary:
      "Help us build more than just houses. Your donation means homes, security, and hope for those in need.",
    reference: "Build a home",
    image: "/media/appeal-home.png",
    body: [
      "Help us build more than just houses. Your donation means homes, security, and hope for those in need.",
      "Mention Build a home as the payment reference so the gift is recorded against this appeal.",
    ],
  },
  {
    slug: "house-renovation",
    title: "House renovation",
    kicker: "Repairs",
    summary:
      "Your donation helps renovate homes for families in need, creating a safe and secure space to live.",
    reference: "Renovation",
    image: "/media/appeal-renovation.png",
    body: [
      "Transform lives with your generosity. Your donation helps renovate homes for families in need, creating a safe and secure space to live.",
      "Mention Renovation as the payment reference so the charity can follow the gift to this appeal.",
    ],
  },
  {
    slug: "medical-support",
    title: "Medical support",
    kicker: "Health",
    summary:
      "Our healthcare programmes offer vital support, covering monthly expenses and emergency care for those struggling to access medical help.",
    reference: "Medical",
    image: "/media/appeal-medical.png",
    body: [
      "Our healthcare programmes offer vital support, covering monthly expenses and emergency care for those struggling to access medical help.",
      "Mention Medical as the payment reference so the contribution is traced to this appeal.",
    ],
  },
  {
    slug: "loan-settlement",
    title: "Loan settlement aid",
    kicker: "Debt relief",
    summary:
      "Our loan settlement support eases financial stress, offering hope, stability, and a fresh start to those overwhelmed by daily debt crises.",
    reference: "Loan aid",
    image: "/media/appeal-loan.png",
    body: [
      "Our loan settlement support eases financial stress, offering hope, stability, and a fresh start to those overwhelmed by daily debt crises.",
      "Mention Loan aid as the payment reference so the gift is tied to this appeal.",
    ],
  },
];

export type GivingOption = {
  slug: string;
  title: string;
  reference: string;
};

export const givingOptions: GivingOption[] = [
  {
    slug: "general",
    title: "Where it is needed most",
    reference: "General fund",
  },
  { slug: "zakat", title: "Zakat", reference: "Zakat" },
  ...appeals.map((appeal) => ({
    slug: appeal.slug,
    title: appeal.title,
    reference: appeal.reference,
  })),
];

export function getAppeal(slug: string) {
  return appeals.find((appeal) => appeal.slug === slug);
}

export function getGivingOption(slug: string) {
  return givingOptions.find((option) => option.slug === slug) ?? givingOptions[0];
}

export const places = [
  {
    title: "Harrow, United Kingdom",
    text: "Locally, the charity supports people experiencing hardship, particularly those facing homelessness, through essential services.",
    image: "/media/gallery-4.webp",
  },
  {
    title: "Sri Lanka",
    text: "Globally, it supports people and communities in Sri Lanka through strategic grants and collaborative partnerships.",
    image: "/media/gallery-5.webp",
  },
] as const;

export const principles = [
  {
    title: "100% donation policy",
    text: "The charity states that donations are used for the work itself, with every contribution traced rather than absorbed into unnamed costs.",
  },
  {
    title: "Golden Thread",
    text: "A Golden Thread system records the path of each gift so the charity can report the impact of a named project.",
  },
  {
    title: "Gift Aid",
    text: "NIDA CS UK can receive Gift Aid from HMRC, which strengthens gifts from eligible UK taxpayers.",
  },
  {
    title: "Public reporting",
    text: "The charity reports to the Charity Commission and describes its financial management as transparent and accountable.",
  },
] as const;

export const audiences = [
  {
    title: "Orphans and vulnerable children",
    text: "The charity names orphans and vulnerable children among the people its work is for.",
  },
  {
    title: "People facing homelessness",
    text: "In Harrow, essential services are aimed at people experiencing hardship, particularly homelessness.",
  },
  {
    title: "Communities in Sri Lanka",
    text: "Grants and partnerships are the route the charity describes for work beyond the UK.",
  },
] as const;
