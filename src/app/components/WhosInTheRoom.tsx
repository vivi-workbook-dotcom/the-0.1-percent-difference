import type { CSSProperties } from "react";
import { people, roomQuote, seniority, type Person } from "../data/people";
import { attendeeCompanies } from "../data/companies";
import { SectionHeading } from "./SectionHeading";

// Where each tile sits on the desktop collage, in px on a 1200 x HEIGHT canvas:
// [left, top, width, height, tilt in degrees, stacking order].
// Higher rows stack on top, so an overlap never covers the name of the card below.
type Spot = [number, number, number, number, number, number];
const HEIGHT = 1085;
const spots: Record<string, Spot> = {
  "Deepak Menon": [0, 40, 330, 400, -3, 4],
  "Karthi Subbaraman": [312, 0, 262, 320, 2, 5],
  "Sanjay Mandava": [556, 44, 322, 396, -1.5, 4],
  seniority: [862, 8, 330, 230, 2.5, 5],
  "Greg Genrich": [900, 222, 290, 340, -2, 4],
  "Mahuya Ghosh": [14, 424, 222, 280, 2, 3],
  "Joe Kleinwaechter": [268, 304, 310, 380, 1.5, 3],
  "Prachi Sakhardande": [586, 424, 306, 370, 2.5, 3],
  quote: [868, 548, 318, 250, -2, 3],
  "Saurav Basu": [46, 690, 236, 290, -2.5, 2],
  "Jennifer Herman": [318, 668, 244, 300, -1.5, 2],
  "Vijay Karthik": [602, 816, 224, 258, -2, 1],
  "Adith Narein": [870, 816, 236, 254, 2.5, 2],
};

function place(key: string) {
  const spot = spots[key];
  if (!spot) return undefined;
  const [x, y, w, h, tilt, z] = spot;
  return {
    "--x": `${x / 12}%`,
    "--y": `${(y / HEIGHT) * 100}%`,
    "--w": `${w / 12}%`,
    "--h": `${(h / HEIGHT) * 100}%`,
    "--tilt": `${tilt}deg`,
    "--z": z,
  } as CSSProperties;
}

function PersonCard({ person }: { person: Person }) {
  const { name, role, company, photo, photoPosition, tags, link, featured, yc } = person;
  return (
    <li className={featured ? "tile person featured" : "tile person"} style={place(name ?? role)}>
      {photo && <img className="face" src={photo} alt="" loading="lazy" style={{ objectPosition: photoPosition }} />}
      <div className="caption">
        {tags?.map(t => <small key={t}>{t}</small>)}
        <h3>{name ?? role}</h3>
        <p>
          {yc && <img className="yc-mark" src="/yc.svg" alt="" />}
          {name ? `${role}, ${company}` : company}
        </p>
      </div>
      {link && <a className="cover" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${name}'s profile`} />}
    </li>
  );
}

export function WhosInTheRoom() {
  return (
    <section id="people" style={{ background: "#060606", padding: "96px 40px", borderTop: "1px solid rgba(244,243,239,0.06)", scrollMarginTop: 76 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <SectionHeading>Who <span style={{ color: "#f6584b" }}>Shows Up</span></SectionHeading>
        </div>

        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p className="company-label">Our people have come from</p>
          <ul className="company-strip">
            {attendeeCompanies.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>

        <ul className="collage">
          {people.map(p => <PersonCard key={p.name ?? p.role} person={p} />)}
          <li className="tile stat" style={place("seniority")}>
            <strong>{seniority.figure}</strong>
            <p>{seniority.text}</p>
          </li>
          <li className="tile quote" style={place("quote")}>
            <blockquote>“{roomQuote.text}”</blockquote>
            <p>{roomQuote.attribution}</p>
          </li>
        </ul>
      </div>

      <style>{`
        .company-label { font-family: Poppins, sans-serif; font-size: 11px; font-weight: 600; color: #f4f3ef; opacity: 0.45; letter-spacing: 0.25em; text-transform: uppercase; margin: 0 0 20px; }
        .company-strip { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px 36px; list-style: none; max-width: 940px; margin: 0 auto; padding: 0; }
        .company-strip li { font-family: Montserrat, sans-serif; font-size: clamp(15px, 1.8vw, 21px); font-weight: 800; letter-spacing: -0.01em; color: #f4f3ef; opacity: 0.7; white-space: nowrap; }
        .collage { list-style: none; margin: 0; padding: 0; position: relative; aspect-ratio: 1200 / ${HEIGHT}; }
        .tile {
          position: absolute; left: var(--x); top: var(--y); width: var(--w); height: var(--h); z-index: var(--z);
          box-sizing: border-box; overflow: hidden; border-radius: 22px;
          border: 1px solid rgba(244,243,239,0.16); background: #121212;
          box-shadow: 0 18px 40px rgba(0,0,0,0.55);
          font-family: Poppins, sans-serif; color: #f4f3ef;
          transform: rotate(var(--tilt));
          transition: transform 0.35s ease, border-color 0.35s ease;
        }
        .tile:hover { z-index: 10; transform: translateY(-8px) rotate(0deg) scale(1.05); border-color: #f6584b; }
        .face { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
        .featured { border-color: rgba(246,88,75,0.55); }
        .caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 48px 16px 16px; background: linear-gradient(transparent, rgba(0,0,0,0.82) 45%, rgba(0,0,0,0.94)); }
        .caption h3 { font-family: Montserrat, sans-serif; font-size: 14px; font-weight: 800; line-height: 1.25; margin: 0 0 3px; }
        .caption p { font-size: 11px; line-height: 1.5; margin: 0; color: rgba(244,243,239,0.75); }
        .featured .caption h3 { font-size: 20px; }
        .featured .caption p { font-size: 12.5px; }
        .caption small { display: inline-block; font-size: 8.5px; font-weight: 700; color: #000; background: #f6584b; border-radius: 999px; padding: 2px 8px; margin: 0 4px 7px 0; letter-spacing: 0.14em; text-transform: uppercase; }
        .cover { position: absolute; inset: 0; border-radius: inherit; }
        .cover:focus-visible { outline: 3px solid #f6584b; outline-offset: -3px; }
        .tile:focus-within { z-index: 10; }
        .yc-mark { display: inline-block; width: 14px; height: 14px; vertical-align: -2px; margin-right: 6px; }
        .stat, .quote { display: flex; flex-direction: column; justify-content: center; padding: 24px; }
        .stat { background: #f6584b; color: #000; border-color: #f6584b; }
        .stat:hover { border-color: #f4f3ef; }
        .stat strong { font-family: Montserrat, sans-serif; font-size: clamp(48px, 6vw, 76px); font-weight: 900; line-height: 1; letter-spacing: -0.03em; }
        .stat p { font-size: 13px; font-weight: 600; line-height: 1.5; margin: 10px 0 0; }
        .quote { background: #f4f3ef; color: #111; }
        .quote blockquote { font-family: Montserrat, sans-serif; font-size: clamp(16px, 1.7vw, 21px); font-weight: 600; font-style: italic; line-height: 1.4; margin: 0 0 12px; }
        .quote p { font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.6; margin: 0; }
        @media (max-width: 1023px) {
          .collage { aspect-ratio: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 122px; grid-auto-flow: dense; gap: 10px; }
          .tile { position: relative; left: auto; top: auto; width: auto; height: auto; }
          .tile:nth-child(odd) { transform: rotate(-1.2deg); }
          .tile:nth-child(even) { transform: rotate(1.2deg); }
          .person { grid-row: span 2; }
          .featured { grid-row: span 3; }
          .stat, .quote { grid-column: 1 / -1; grid-row: span 2; }
          .featured .caption h3 { font-size: 15px; }
          .featured .caption p { font-size: 11px; }
          .person:not(.featured) small { display: none; }
          .caption { padding: 32px 12px 12px; }
        }
        @media (prefers-reduced-motion: reduce) { .tile { transition: none; } }
      `}</style>
    </section>
  );
}
