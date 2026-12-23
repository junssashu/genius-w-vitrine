type Contact = { email: string; phones: readonly string[]; url: string };

const REAL_CONTACT: Contact = {
  email: "juniuswabo@gmail.com",
  phones: ["+237 695 299 095", "+237 672 473 291"],
  url: "https://genius-wabo.com",
};

const DEMO_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SAMPLE_CONTACT: Contact = {
  email: "contact@example.com",
  phones: ["+237 6XX XXX XXX"],
  url: DEMO_HOST ? `https://${DEMO_HOST}` : "http://localhost:3000",
};

// Same test as isDemo, written out here so the compiler drops the unused details from the browser files.
const contact = process.env.NEXT_PUBLIC_DEMO === "1" ? SAMPLE_CONTACT : REAL_CONTACT;

export const brand = {
  ...contact,
  name: "GENIUS.W",
  founder: "Junius Wabo",
  tagline: "Maison de Couture",
  city: "Yaoundé",
  country: "Cameroun",
  locale: "fr-FR",
  socials: {
    instagram:
      "https://www.instagram.com/genius_wabo.official?igsh=bTZpOW9qbmUycXFv&utm_source=qr",
    facebook: "https://www.facebook.com/share/18QskaAfF8/?mibextid=wwXIfr",
  },
} as const;

export type Brand = typeof brand;
