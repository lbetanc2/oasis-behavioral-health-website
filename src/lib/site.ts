export type Language = "en" | "es";

export const practice = {
  name: "Oasis Behavioral Health — Portfolio Demo",
  street: "Example address (removed)",
  cityLine: "Monroe, NC",
  phone: "(555) 010-0000",
  phoneHref: "#portfolio-demo",
  fax: "Not available",
  email: "demo@example.invalid",
  bookingUrl: "#portfolio-demo",
  directionsUrl: "#portfolio-demo",
  patientPortalUrl: null as string | null,
  mapEmbedUrl: "about:blank",
} as const;

/** Confirmed regular hours; temporary holiday closures are never added here. */
export const officeHours = {
  en: {
    title: "Office Hours",
    weekdays: "Monday–Friday",
    weekdayHours: "9:00 AM – 6:00 PM",
    weekend: "Saturday–Sunday",
    closed: "Closed",
    holidayNote: "Hours may vary on holidays.",
    compactWeekdays: "Mon–Fri",
    compactWeekend: "Sat–Sun",
  },
  es: {
    title: "Horario de Oficina",
    weekdays: "Lunes–viernes",
    weekdayHours: "9:00 a. m. – 6:00 p. m.",
    weekend: "Sábado–domingo",
    closed: "Cerrado",
    holidayNote: "El horario puede variar en días festivos.",
    compactWeekdays: "Lun–vie",
    compactWeekend: "Sáb–dom",
  },
} as const;

export const navigation = {
  en: [
    { to: "/", label: "Home", exact: true },
    { to: "/services", label: "Services", exact: false },
    { to: "/our-providers", label: "Providers", exact: false },
    { to: "/insurance", label: "Insurance", exact: false },
    { to: "/virtual-waiting-room", label: "Virtual Waiting Room", exact: false },
    { to: "/crisis-resources", label: "Resources", exact: false },
    { to: "/contact-us", label: "Contact", exact: false },
  ],
  es: [
    { to: "/en-espanol", label: "Inicio", exact: true },
    { to: "/sobre-nosotros", label: "Sobre Nosotros", exact: false },
    { to: "/nuestros-proveedores-de-salud", label: "Proveedores", exact: false },
    { to: "/contactenos", label: "Contáctenos", exact: false },
  ],
} as const;

/** Footer lists: every page by its full name, including ones the top menu leaves out. */
export const footerNavigation = {
  en: [
    { to: "/about-us", label: "About Us" },
    { to: "/services", label: "Services" },
    { to: "/our-providers", label: "Our Providers" },
    { to: "/insurance", label: "Insurance" },
    { to: "/crisis-resources", label: "Crisis Resources" },
    { to: "/virtual-waiting-room", label: "Virtual Waiting Room" },
    { to: "/contact-us", label: "Contact Us" },
  ],
  es: [
    { to: "/en-espanol", label: "En Español" },
    { to: "/sobre-nosotros", label: "Sobre Nosotros" },
    { to: "/nuestros-proveedores-de-salud", label: "Nuestros Proveedores de Salud" },
    { to: "/contactenos", label: "Contáctenos" },
  ],
} as const;

/** Each Spanish page and the English page it mirrors, for the language switch. */
export const counterparts = [
  ["/", "/en-espanol"],
  ["/about-us", "/sobre-nosotros"],
  ["/our-providers", "/nuestros-proveedores-de-salud"],
  ["/contact-us", "/contactenos"],
] as const;

export type SwitchTarget = (typeof counterparts)[number][number];

export function languageOf(pathname: string): Language {
  const path = pathname.replace(/\/+$/, "") || "/";
  return counterparts.some(([, es]) => es === path) ? "es" : "en";
}

export function otherLanguagePath(pathname: string): SwitchTarget {
  const path = pathname.replace(/\/+$/, "") || "/";
  for (const [en, es] of counterparts) {
    if (path === en) return es;
    if (path === es) return en;
  }
  return "/en-espanol";
}

export const conditions = {
  en: [
    "Anxiety",
    "Depression",
    "ADHD",
    "PTSD",
    "OCD",
    "Autism",
    "Oppositional Defiant Disorder",
    "Bipolar Disorder",
  ],
  es: [
    "Ansiedad",
    "Depresión",
    "TDAH",
    "Trastorno de Estrés Postraumático",
    "Trastorno Obsesivo-Compulsivo",
    "Autismo",
    "Trastorno de Oposición Desafiante",
    "Trastorno Bipolar",
  ],
} as const;

export type Provider = {
  name: string;
  credentials: string;
  photo: string | null;
  bio: readonly string[];
  roomUrl: string | null;
  roomLabel: string;
};


// Synthetic records only; real provider data and waiting-room URLs are excluded.
export const providers: readonly Provider[] = Array.from({length: 7}, (_, i) => ({
  name: `Demo Provider ${i+1}`, credentials: "Example", photo: null, bio: ["Illustrative profile only."], roomUrl: null, roomLabel: ""
}));
