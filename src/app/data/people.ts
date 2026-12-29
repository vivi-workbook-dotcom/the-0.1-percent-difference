export interface Person {
  /** Leave out until confirmed: the card then leads with the role. */
  name?: string;
  role: string;
  company: string;
  photo?: string;
  photoPosition?: string;
  tag?: "Summit" | "Morning Paper" | "Podcast";
  /** Shown as a larger card in the top row. Keep to three. */
  featured?: boolean;
  /** Adds the Y Combinator mark beside the role line. */
  yc?: boolean;
}

export const people: Person[] = [
  { name: "Deepak Menon", role: "VP, Product Experiences", company: "Microsoft", photo: "/speaker-deepak.jpg", tag: "Summit", featured: true },
  { name: "Sanjay Mandava", role: "2x Y Combinator founder", company: "Landeed", photo: "/speaker-sanjay.png", tag: "Summit", featured: true, yc: true },
  { name: "Joe Kleinwaechter", role: "Vice President", company: "ADP", photo: "/speaker-joe.jpg", featured: true },
  { name: "Mahuya Ghosh", role: "Director, Product Line Manager", company: "Dell Technologies", photo: "/speaker-mahuya.png", photoPosition: "center 20%", tag: "Summit" },
  { role: "VP", company: "Dell" },
  { name: "Saurav Basu", role: "Head of AI Labs", company: "ADP", photo: "/speaker-saurav.png", tag: "Summit" },
  { name: "Greg Genrich", role: "Senior Director", company: "ADP", photo: "/speaker-greg.jpg" },
  { name: "Jennifer Herman", role: "Senior Director", company: "ADP", photo: "/speaker-jennifer.jpg" },
  { name: "Prachi Sakhardande", role: "Principal Manager, Design & Research", company: "Microsoft", photo: "/speaker-prachi.jpg" },
  { name: "Karthi Subbaraman", role: "Senior Director", company: "ServiceNow", photo: "/speaker-karthi.jpg" },
  { name: "Vijay Karthik", role: "Senior UX Designer", company: "Google", photo: "/speaker-vijay.jpg" },
  { name: "Adith Narein", role: "Design Engineer", company: "Sarvam AI", photo: "/speaker-adith.png", tag: "Summit" },
  { role: "Design Lead", company: "Google Cloud", tag: "Morning Paper" },
];

export const roomQuote = {
  text: "…screening takes effort and you always put that in.",
  attribution: "Design Lead, Google Cloud",
};
