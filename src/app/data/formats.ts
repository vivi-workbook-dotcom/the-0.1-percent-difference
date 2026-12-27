export interface Format {
  name: string;
  detail: string;
  cta: string;
  /** A route on this site ("/…"), a section on the homepage ("#…") or a full URL. */
  href: string;
  /** Photo in /public. Cards without one show a plain tinted panel. */
  image?: string;
}

export const formats: Format[] = [
  { name: "Flagship Summits", detail: "Keynotes, panels and fireside chats, all in one room.", cta: "See the 2026 summit", href: "/summits/product-velocity-2026", image: "/hero/crowd.jpg" },
  { name: "Partner Roundtables & Salons", detail: "Co-hosted executive rooms and leadership panels.", cta: "Talk to us about co-hosting", href: "https://linkedin.com/in/vethavarshini" },
  { name: "The Morning Paper", detail: "Breakfast salons for 10 people.", cta: "See upcoming dates", href: "#events" },
  { name: "Hands-On Workshops", detail: "Small, capped cohorts.", cta: "See upcoming dates", href: "#events" },
];
