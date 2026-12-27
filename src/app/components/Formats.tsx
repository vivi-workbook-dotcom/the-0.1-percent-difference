import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { formats, type Format } from "../data/formats";
import { SectionHeading } from "./SectionHeading";

function FormatCard({ format }: { format: Format }) {
  const { name, detail, cta, href, image, altImage } = format;
  const body = (
    <>
      <div className="format-media">
        {image && <img src={image} alt="" loading="lazy" />}
        {altImage && <img src={altImage} alt="" loading="lazy" className="format-alt" />}
      </div>
      <div className="format-body">
        <h3>{name}</h3>
        <p>{detail}</p>
        <span>{cta} <ArrowUpRight size={14} /></span>
      </div>
    </>
  );

  if (href.startsWith("/")) return <Link to={href} className="format-card">{body}</Link>;
  if (href.startsWith("#")) return <a href={href} className="format-card">{body}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className="format-card">{body}</a>;
}

export function Formats() {
  return (
    <section id="formats" style={{ background: "#000", padding: "96px 40px", borderTop: "1px solid rgba(244,243,239,0.06)", scrollMarginTop: 76 }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <SectionHeading>Ways to get <span style={{ color: "#f6584b" }}>in the room</span></SectionHeading>
        <div className="format-grid">
          {formats.map(f => <FormatCard key={f.name} format={f} />)}
        </div>
      </div>

      <style>{`
        .format-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
        .format-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 24px;
          border: 1px solid rgba(244,243,239,0.1);
          background: #0a0a0a;
          text-decoration: none;
          font-family: Poppins, sans-serif;
          color: #f4f3ef;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .format-card:hover, .format-card:focus-visible { border-color: rgba(246,88,75,0.55); transform: translateY(-3px); }
        .format-media { position: relative; aspect-ratio: 16 / 9; background: linear-gradient(135deg, rgba(246,88,75,0.28), rgba(246,88,75,0.04) 70%); }
        .format-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .format-media .format-alt { position: absolute; inset: 0; opacity: 0; animation: format-fade 10s ease-in-out infinite; }
        @keyframes format-fade { 0%, 40% { opacity: 0; } 50%, 90% { opacity: 1; } 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .format-media .format-alt { animation: none; } }
        .format-body { display: flex; flex-direction: column; flex: 1; gap: 10px; padding: 28px; }
        .format-body h3 { font-family: Montserrat, sans-serif; font-size: 24px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.2; margin: 0; }
        .format-body p { font-size: 14px; line-height: 1.7; opacity: 0.55; margin: 0; }
        .format-body span { display: inline-flex; align-items: center; gap: 6px; margin-top: auto; padding-top: 10px; font-size: 11px; font-weight: 700; color: #f6584b; letter-spacing: 0.08em; text-transform: uppercase; }
        @media (max-width: 700px) { .format-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
