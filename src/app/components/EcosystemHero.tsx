import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { luma } from "../data/luma";

// Listed left column first, then right. Widths stay well under the source size so photos stay sharp.
const photos = {
  left: [
    { src: "/hero/meetup-booth.jpg", alt: "Attendees posing with a The Product Street photo frame", width: 300, ratio: "4 / 3", rotate: -3, align: "flex-start" },
    { src: "/hero/workshop-table.jpg", alt: "Workshop discussion around a table", width: 300, ratio: "3 / 2", rotate: 2, align: "flex-end" },
  ],
  right: [
    { src: "/hero/fireside.jpg", alt: "Fireside chat on stage", width: 260, ratio: "3 / 2", rotate: 2, align: "flex-end" },
    { src: "/hero/crowd.jpg", alt: "Summit audience cheering", width: 300, ratio: "16 / 10", rotate: -2, align: "flex-start" },
    { src: "/hero/community.jpg", alt: "Group photo of the community", width: 240, ratio: "16 / 10", rotate: 1.5, align: "flex-end" },
  ],
};

const cta = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontFamily: "Poppins, sans-serif",
  fontSize: 12,
  fontWeight: 700,
  padding: "14px 28px",
  textDecoration: "none",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  borderRadius: 2,
  position: "relative",
  overflow: "hidden",
} as const;

function PhotoColumn({ side }: { side: keyof typeof photos }) {
  return (
    <div className={`bento-column bento-${side}`}>
      {photos[side].map(p => (
        <div
          key={p.src}
          className="bento-photo"
          style={{ "--w": `${p.width}px`, "--r": `${p.rotate}deg`, aspectRatio: p.ratio, alignSelf: p.align } as React.CSSProperties}
        >
          <img src={p.src} alt={p.alt} />
        </div>
      ))}
    </div>
  );
}

export function EcosystemHero({ hasEvents }: { hasEvents: boolean }) {
  return (
    <section className="hero-section bento-hero">
      <div className="bento-layout">
        <motion.div
          className="hero-content bento-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 24 }}>
            <div className="accent-line" />
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, fontWeight: 600, color: "#f6584b", letterSpacing: "0.3em", textTransform: "uppercase" }}>
              On air &amp; in the room
            </span>
            <div className="accent-line" />
          </div>

          <h1 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(36px, 4.6vw, 64px)", fontWeight: 900, color: "#f4f3ef", lineHeight: 1.04, letterSpacing: "-0.04em", margin: 0 }}>
            Where the people building tech <span style={{ color: "#f6584b", whiteSpace: "nowrap" }}>talk shop.</span>
          </h1>

          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 15, color: "#f4f3ef", opacity: 0.55, lineHeight: 1.85, maxWidth: 480, margin: "24px auto 36px" }}>
            Conversations, curated rooms, and high-signal community for product, AI, and engineering leaders.
          </p>

          <div className="bento-ctas">
            {hasEvents ? (
              <a href="#events" className="btn-shine" style={{ ...cta, color: "#000", background: "#f6584b" }}>
                Upcoming Events
                <ArrowDown size={14} />
              </a>
            ) : (
              <a href={luma.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn-shine" style={{ ...cta, color: "#000", background: "#f6584b" }}>
                Follow us on Luma
                <ArrowUpRight size={14} />
              </a>
            )}
            <Link to="/summits/product-velocity-2026" style={{ ...cta, color: "#f4f3ef", border: "1px solid rgba(244,243,239,0.2)" }}>
              Explore Summits
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* After the copy in the DOM so that small screens show it below the buttons. */}
        <div className="bento-photos">
          <PhotoColumn side="left" />
          <PhotoColumn side="right" />
        </div>
      </div>

      <style>{`
        .bento-hero { background: #000; padding: 76px 32px 0; overflow: hidden; }
        .bento-layout {
          max-width: 1360px;
          margin: 0 auto;
          min-height: calc(100vh - 140px);
          display: grid;
          grid-template-columns: minmax(200px, 300px) minmax(0, 1fr) minmax(200px, 300px);
          grid-template-areas: "left copy right";
          column-gap: 40px;
          align-items: center;
          padding: 40px 0;
        }
        .bento-copy { grid-area: copy; text-align: center; }
        .bento-ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
        .bento-photos { display: contents; }
        .bento-column { display: flex; flex-direction: column; justify-content: center; gap: 32px; }
        .bento-left { grid-area: left; }
        .bento-right { grid-area: right; }
        .bento-photo {
          width: min(var(--w), 100%);
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid rgba(244,243,239,0.16);
          box-shadow: 0 16px 40px rgba(0,0,0,0.5);
          transform: rotate(var(--r));
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        .bento-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .bento-photo:hover { transform: rotate(0deg) scale(1.05); z-index: 2; }

        /* Too narrow to flank the copy: one scrollable strip under the buttons. */
        @media (max-width: 1099px) {
          .bento-layout { display: block; min-height: 0; padding: 56px 0 24px; }
          .bento-photos {
            display: flex;
            align-items: center;
            gap: 14px;
            overflow-x: auto;
            scroll-snap-type: x proximity;
            margin: 32px -32px 0;
            padding: 16px 32px;
            scroll-padding: 0 32px;
          }
          .bento-column { display: contents; }
          .bento-photo { width: 240px; height: 170px; aspect-ratio: auto !important; scroll-snap-align: start; }
        }
        @media (max-width: 767px) {
          .bento-layout { padding-top: 40px; }
          .bento-photos { margin-left: -20px; margin-right: -20px; padding-left: 20px; padding-right: 20px; scroll-padding: 0 20px; }
          .bento-ctas { flex-direction: column; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bento-photo { transition: none; }
        }
      `}</style>
    </section>
  );
}
