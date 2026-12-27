import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { summits } from "../data/summits";

export function Conferences() {
  return (
    <section
      id="conferences"
      style={{
        background: "#060606",
        padding: "120px 40px",
        borderTop: "1px solid rgba(244,243,239,0.06)",
        scrollMarginTop: 76,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div className="accent-line" />
          <span style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: "#f6584b",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}>
            Conferences
          </span>
        </div>
        <h2 style={{
          fontFamily: "Montserrat, sans-serif",
          fontSize: "clamp(32px, 5vw, 64px)",
          fontWeight: 900,
          color: "#f4f3ef",
          letterSpacing: "-0.03em",
          lineHeight: 1,
          margin: "0 0 64px",
        }}>
          Our summits
        </h2>

        <div style={{ display: "grid", gap: 24 }}>
          {summits.map((s) => (
            <motion.div
              key={s.path}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Link
                to={s.path}
                className="summit-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  border: "1px solid rgba(244,243,239,0.08)",
                  background: "#000",
                  textDecoration: "none",
                }}
              >
                <img
                  src={s.image}
                  alt={s.imageAlt}
                  style={{ width: "100%", height: "100%", minHeight: 240, maxHeight: 360, objectFit: "cover", display: "block" }}
                />
                <div style={{ padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
                  <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 11, fontWeight: 600, color: "#f6584b", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    {s.status} · {s.date} · {s.venue}
                  </span>
                  <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, color: "#f4f3ef", letterSpacing: "-0.03em", lineHeight: 1.1, margin: 0 }}>
                    {s.name}
                  </h3>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#f4f3ef", opacity: 0.45, lineHeight: 1.85, margin: 0 }}>
                    {s.summary}
                  </p>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "Poppins, sans-serif", fontSize: 12, fontWeight: 700, color: "#f4f3ef", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    View recap <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .summit-card { transition: border-color 0.25s ease; }
        .summit-card:hover, .summit-card:focus-visible { border-color: rgba(246,88,75,0.5) !important; }
      `}</style>
    </section>
  );
}
