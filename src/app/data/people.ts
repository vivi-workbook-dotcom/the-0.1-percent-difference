export interface Person {
  /** Leave out until confirmed: the card then leads with the role. */
  name?: string;
  role: string;
  company: string;
  photo?: string;
  photoPosition?: string;
  tag?: "Summit" | "Morning Paper" | "Podcast";
}

// Keep this to 10 at most: two rows of five on a laptop, five rows on a phone.
export const people: Person[] = [
  { name: "Sanjay Mandava", role: "Co-founder", company: "Landeed (YC)", photo: "/speaker-sanjay.png", tag: "Summit" },
  { role: "VP", company: "Dell" },
  { name: "Saurav Basu", role: "Head of AI Labs", company: "ADP", photo: "/speaker-saurav.png", tag: "Summit" },
  { name: "Adith Narein", role: "Design Engineer", company: "Sarvam AI", photo: "/speaker-adith.png", tag: "Summit" },
  { role: "Design Lead", company: "Google Cloud", tag: "Morning Paper" },
];

export const roomQuote = {
  text: "…screening takes effort and you always put that in.",
  attribution: "Design Lead, Google Cloud",
};
