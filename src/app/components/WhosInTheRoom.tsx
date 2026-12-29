import { people, roomQuote, type Person } from "../data/people";
import { attendeeCompanies } from "../data/companies";
import { SectionHeading } from "./SectionHeading";

function PersonCard({ person }: { person: Person }) {
  const { name, role, company, photo, photoPosition, tag, featured, yc } = person;
  return (
    <li className={featured ? "person-card featured" : "person-card"}>
      <div className="person-photo">
        {photo
          ? <img src={photo} alt={name ?? `${role}, ${company}`} loading="lazy" style={{ objectPosition: photoPosition }} />
          : <span aria-hidden="true">{company.charAt(0)}</span>}
      </div>
      <h3>{name ?? role}</h3>
      <p>
        {yc && <img className="yc-mark" src="/yc.svg" alt="" />}
        {name ? `${role}, ${company}` : company}
      </p>
      {tag && <small>{tag}</small>}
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

        {[true, false].map(top => (
          <ul key={String(top)} className="person-grid">
            {people.filter(p => !!p.featured === top).map(p => <PersonCard key={`${p.role}-${p.company}`} person={p} />)}
          </ul>
        ))}

        <figure style={{ maxWidth: 680, margin: "56px auto 0", textAlign: "center" }}>
          <blockquote style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 500, fontStyle: "italic", color: "#f4f3ef", lineHeight: 1.45, margin: 0 }}>
            “{roomQuote.text}”
          </blockquote>
          <figcaption style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, fontWeight: 600, color: "#f4f3ef", opacity: 0.45, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 16 }}>
            {roomQuote.attribution}
          </figcaption>
        </figure>
      </div>

      <style>{`
        .company-label { font-family: Poppins, sans-serif; font-size: 11px; font-weight: 600; color: #f4f3ef; opacity: 0.45; letter-spacing: 0.25em; text-transform: uppercase; margin: 0 0 20px; }
        .company-strip { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px 36px; list-style: none; max-width: 940px; margin: 0 auto; padding: 0; }
        .company-strip li { font-family: Montserrat, sans-serif; font-size: clamp(15px, 1.8vw, 21px); font-weight: 800; letter-spacing: -0.01em; color: #f4f3ef; opacity: 0.7; white-space: nowrap; }
        .person-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; list-style: none; margin: 0; padding: 0; }
        .person-card {
          width: calc((100% - 64px) / 5);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 24px 14px;
          border-radius: 20px;
          border: 1px solid rgba(244,243,239,0.1);
          background: #0a0a0a;
          font-family: Poppins, sans-serif;
          color: #f4f3ef;
        }
        .person-photo { width: 96px; height: 96px; border-radius: 50%; overflow: hidden; display: flex; align-items: center; justify-content: center; background: rgba(246,88,75,0.12); margin-bottom: 16px; }
        .person-photo img { width: 100%; height: 100%; object-fit: cover; }
        .person-photo span { font-family: Montserrat, sans-serif; font-size: 32px; font-weight: 900; color: #f6584b; }
        .person-card h3 { font-family: Montserrat, sans-serif; font-size: 15px; font-weight: 800; line-height: 1.3; margin: 0 0 6px; }
        .person-card p { font-size: 12px; line-height: 1.6; opacity: 0.55; margin: 0 0 14px; }
        .person-card small { margin-top: auto; font-size: 9px; font-weight: 700; color: #f6584b; border: 1px solid rgba(246,88,75,0.35); border-radius: 999px; padding: 3px 9px; letter-spacing: 0.14em; text-transform: uppercase; }
        .person-grid + .person-grid { margin-top: 16px; }
        .yc-mark { display: inline-block; width: 15px; height: 15px; vertical-align: -2px; margin-right: 6px; }
        .person-card.featured { width: calc((100% - 32px) / 3); padding: 36px 20px; border-color: rgba(246,88,75,0.35); }
        .featured .person-photo { width: 176px; height: 176px; margin-bottom: 22px; }
        .featured .person-photo span { font-size: 56px; }
        .featured h3 { font-size: 22px; }
        .featured p { font-size: 14px; opacity: 1; color: rgba(244,243,239,0.75); }
        @media (max-width: 767px) { .person-card.featured { width: 100%; } }
        @media (max-width: 1023px) { .person-card { width: calc((100% - 32px) / 3); } }
        @media (max-width: 640px) { .person-card { width: calc((100% - 16px) / 2); } }
      `}</style>
    </section>
  );
}
