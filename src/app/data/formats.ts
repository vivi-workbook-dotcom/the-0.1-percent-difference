export interface Format {
  name: string;
  detail: string;
  cta: string;
  /** A route on this site ("/…"), a section on the homepage ("#…") or a full URL. */
  href: string;
  /** Photo in /public. Cards without one show a plain tinted panel. */
  image?: string;
  /** Optional second photo that the card fades to and from. */
  altImage?: string;
}

export const formats: Format[] = [
  { name: "Flagship Summits", detail: "Keynotes, panels and fireside chats, all in one room.", cta: "See the 2026 summit", href: "/summits/product-velocity-2026", image: "/hero/crowd.jpg" },
  { name: "Partner Roundtables & Salons", detail: "Co-hosted executive rooms and leadership panels.", cta: "Talk to us about co-hosting", href: "https://linkedin.com/in/vethavarshini", image: "/formats/panel.jpg" },
  { name: "The Morning Paper", detail: "Coffee, one printed article and a table of 10 to question it together. Free, curated, and a new subject every issue.", cta: "See issue #2", href: "https://luma.com/fybfve9t", image: "/formats/morning-paper-1.jpg", altImage: "/formats/morning-paper-2.jpg" },
  { name: "Hands-On Workshops", detail: "Small, capped cohorts.", cta: "See Prototype Your 2027", href: "https://luma.com/r3eoaeen", image: "/formats/workshop.jpg" },
];
