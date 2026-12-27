import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const cta = {
  display: "inline-flex",
  alignItems: "center",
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

export function EcosystemHero() {
  return (
    <section
      className="hero-section ecosystem-hero"
      style={{
        minHeight: "80vh",
        background: "#000",
        display: "flex",
        alignItems: "center",
        padding: "76px 40px 0",
      }}
    >
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ maxWidth: 1280, width: "100%", margin: "0 auto" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div className="accent-line" />
          <span style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: "#f6584b",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}>
            The Product Street · 2027
          </span>
        </div>

        <h1 style={{
          fontFamily: "Montserrat, sans-serif",
          fontSize: "clamp(36px, 5.5vw, 76px)",
          fontWeight: 900,
          color: "#f4f3ef",
          lineHeight: 1.02,
          letterSpacing: "-0.04em",
          maxWidth: 1000,
          margin: 0,
        }}>
          For people more excited about what AI{" "}
          <span style={{ color: "#f6584b" }}>makes possible</span> than what it makes easy.
        </h1>

        <p style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: 15,
          color: "#f4f3ef",
          opacity: 0.45,
          lineHeight: 1.9,
          maxWidth: 560,
          margin: "28px 0 40px",
        }}>
          Conferences, community and conversations for product builders.
        </p>

        <div className="hero-ctas" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <a href="#conferences" className="btn-shine" style={{ ...cta, color: "#000", background: "#f6584b" }}>
            Explore Conferences
            <ArrowDown size={14} />
          </a>
          <a
            href="https://youtube.com/@TheProductStreet"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...cta, color: "#f4f3ef", border: "1px solid rgba(244,243,239,0.16)" }}
          >
            Watch the Show
            <ArrowUpRight size={14} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
