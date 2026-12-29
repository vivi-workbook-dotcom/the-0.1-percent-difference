import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { luma } from "../data/luma";

export function UpcomingEvents() {
  // This section appears after the page loads, so handle a direct link to /#events here.
  useEffect(() => {
    if (window.location.hash === "#events") document.getElementById("events")?.scrollIntoView();
  }, []);

  return (
    <section
      id="events"
      style={{
        background: "#060606",
        padding: "96px 40px",
        borderTop: "1px solid rgba(244,243,239,0.06)",
        scrollMarginTop: 76,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 32 }}>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif",
            fontSize: "clamp(32px, 4.5vw, 56px)",
            fontWeight: 900,
            color: "#f4f3ef",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            margin: 0,
          }}>
            Upcoming <span style={{ color: "#f6584b" }}>Events</span>
          </h2>
          {luma.calendarUrl && (
            <a
              href={luma.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "Poppins, sans-serif",
                fontSize: 12,
                fontWeight: 700,
                color: "#000",
                background: "#f6584b",
                padding: "12px 22px",
                borderRadius: 999,
                textDecoration: "none",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                position: "relative",
                overflow: "hidden",
              }}
            >
              Follow us on Luma
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        <div style={{ background: "#0a0a0a", border: "1px solid rgba(244,243,239,0.1)", borderRadius: 20, overflow: "hidden" }}>
          {luma.embedUrl ? (
            <iframe
              src={luma.embedUrl}
              title="The Product Street events on Luma"
              loading="lazy"
              allow="fullscreen; payment"
              style={{ display: "block", width: "100%", height: 320, border: 0 }}
            />
          ) : (
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, color: "#f4f3ef", opacity: 0.45, textAlign: "center", padding: "80px 24px", margin: 0 }}>
              Upcoming events will be listed here.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
