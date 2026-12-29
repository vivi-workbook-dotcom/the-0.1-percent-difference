export interface Person {
  /** Leave out until confirmed: the card then leads with the role. */
  name?: string;
  role: string;
  company: string;
  photo?: string;
  photoPosition?: string;
  tags?: ("Summit" | "Morning Paper" | "Podcast")[];
  /** Profile page that the card opens. */
  link?: string;
  /** Gets a larger card in the collage. */
  featured?: boolean;
  /** Adds the Y Combinator mark beside the role line. */
  yc?: boolean;
}

export const people: Person[] = [
  { name: "Deepak Menon", role: "VP, Product Experiences", company: "Microsoft", photo: "/speaker-deepak.jpg", featured: true, link: "https://www.linkedin.com/in/deepakamenon/", tags: ["Summit"] },
  { name: "Sanjay Mandava", role: "2x Y Combinator founder", company: "Landeed", photo: "/speaker-sanjay.png", featured: true, yc: true, link: "https://www.ycombinator.com/founders/sanjay-mandava", tags: ["Summit"] },
  { name: "Joe Kleinwaechter", role: "Vice President", company: "ADP", photo: "/speaker-joe.jpg", featured: true, link: "https://www.linkedin.com/in/joekleinwaechter/", tags: ["Podcast"] },
  { name: "Mahuya Ghosh", role: "Director, Product Line Manager", company: "Dell Technologies", photo: "/speaker-mahuya.png", photoPosition: "center 20%", link: "https://www.linkedin.com/in/mahuyaghosh/", tags: ["Summit"] },
  { name: "Saurav Basu", role: "Head of AI Labs", company: "ADP", photo: "/speaker-saurav.png", link: "https://www.linkedin.com/in/saurav-basu-276b4930/", tags: ["Summit"] },
  { name: "Greg Genrich", role: "Senior Director", company: "ADP", photo: "/speaker-greg.jpg", featured: true, link: "https://www.linkedin.com/in/greggenrich/", tags: ["Podcast"] },
  { name: "Jennifer Herman", role: "Senior Director", company: "ADP", photo: "/speaker-jennifer.jpg", link: "https://www.linkedin.com/in/jenniferhermanux/", tags: ["Podcast"] },
  { name: "Prachi Sakhardande", role: "Principal Manager, Design & Research", company: "Microsoft", photo: "/speaker-prachi.jpg", featured: true, link: "https://www.linkedin.com/in/prachisakhardande/", tags: ["Podcast"] },
  { name: "Karthi Subbaraman", role: "Senior Director", company: "ServiceNow", photo: "/speaker-karthi.jpg", featured: true, link: "https://www.linkedin.com/in/skarthi/", tags: ["Podcast"] },
  { name: "Vijay Karthik", role: "Senior UX Designer", company: "Google", photo: "/speaker-vijay.jpg", link: "https://www.linkedin.com/in/vijaykarthikv/", tags: ["Summit", "Podcast", "Morning Paper"] },
  { name: "Adith Narein", role: "Design Engineer", company: "Sarvam AI", photo: "/speaker-adith.png", link: "https://www.linkedin.com/in/adithnarein/", tags: ["Summit"] },
];

export const roomQuote = {
  text: "…screening takes effort and you always put that in.",
  attribution: "Senior UX Designer, Google",
};

export const seniority = {
  figure: "82%",
  text: "of our attendees hold Senior, Lead, Principal, Director or Founder titles",
};
