import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { ConferencesMenu } from "./ConferencesMenu";
import { summits } from "../data/summits";

function YouTubeIcon({ size = 28 }: { size?: number }) {
  return <img src="/youtube.png" alt="YouTube" width={size} height={size} style={{ display: "block", objectFit: "contain" }} />;
}

const YOUTUBE_LINK = "https://youtube.com/@theproductstreet?si=-5p58v__NIiE_GE-";

interface NavbarProps {
  /** Sections of the current page to link to. */
  links: { label: string; id: string }[];
  /** Height of anything fixed above the bar (the announcement ribbon). */
  offsetTop?: number;
}

export function Navbar({ links, offsetTop = 0 }: NavbarProps) {
  const navigate = useNavigate();
  const goTo = (id: string) => navigate({ hash: id }, { replace: true });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: offsetTop,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
          background: scrolled || menuOpen ? "rgba(0,0,0,0.96)" : "rgba(0,0,0,0.75)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid rgba(244,243,239,0.06)" : "1px solid rgba(244,243,239,0.03)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 76,
          }}
        >
          {/* Logo */}
          <Link to="/" aria-label="The Product Street home" style={{ display: "block" }}>
            <img
              src="/logo.png"
              alt="The Product Street"
              style={{
                height: 46,
                width: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Link>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {/* Desktop nav links */}
            <div
              className="nav-links-desktop"
              style={{ display: "flex", alignItems: "center", gap: 28 }}
            >
              <ConferencesMenu />
              {links.map(link => (
                <button
                  key={link.id}
                  onClick={() => goTo(link.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Poppins, sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#f4f3ef",
                    opacity: 0.75,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: 0,
                    transition: "opacity 0.2s ease, color 0.2s ease",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.color = "#f6584b"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = "0.75"; e.currentTarget.style.color = "#f4f3ef"; }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* YouTube icon CTA — no container, just the logo */}
            <a
              href={YOUTUBE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-register-desktop nav-yt-cta"
              aria-label="Subscribe on YouTube"
              style={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                transition: "transform 0.2s ease, opacity 0.2s ease",
                opacity: 0.9,
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.opacity = "1"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.opacity = "0.9"; }}
            >
              <YouTubeIcon size={28} />
            </a>

            {/* Hamburger — mobile only */}
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#f4f3ef",
                display: "flex",
                alignItems: "center",
                padding: 4,
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className="nav-mobile-drawer"
          style={{
            overflow: "hidden",
            maxHeight: menuOpen ? 440 : 0,
            visibility: menuOpen ? "visible" : "hidden",
            transition: "max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.35s",
            borderTop: menuOpen ? "1px solid rgba(244,243,239,0.06)" : "none",
          }}
        >
          <div style={{ padding: "24px 40px 32px" }}>
            <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 10, fontWeight: 600, color: "#f6584b", letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 4px" }}>
              Conferences
            </p>
            {summits.map(s => (
              <Link
                key={s.path}
                to={s.path}
                onClick={() => setMenuOpen(false)}
                style={{ display: "block", padding: "12px 0 16px", borderBottom: "1px solid rgba(244,243,239,0.05)", fontFamily: "Poppins, sans-serif", fontSize: 14, fontWeight: 600, color: "#f4f3ef", textDecoration: "none" }}
              >
                {s.name}
              </Link>
            ))}
            {links.map((link, i, arr) => (
              <button
                key={link.id}
                onClick={() => { goTo(link.id); setMenuOpen(false); }}
                style={{
                  display: "block",
                  width: "100%",
                  background: "none",
                  border: "none",
                  borderBottom: i < arr.length - 1 ? "1px solid rgba(244,243,239,0.05)" : "none",
                  cursor: "pointer",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#f4f3ef",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "16px 0",
                  textAlign: "left",
                  opacity: 0.7,
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}
              >
                {link.label}
              </button>
            ))}
            <a
              href={YOUTUBE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 20,
                textDecoration: "none",
                color: "#fff",
                opacity: 0.8,
              }}
            >
              <YouTubeIcon size={26} />
              <span style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: "#f4f3ef",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}>
                Subscribe on YouTube
              </span>
            </a>
          </div>
        </div>
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .nav-links-desktop { display: flex !important; }
          .nav-hamburger { display: none !important; }
          .nav-mobile-drawer { display: none !important; }
          .nav-register-desktop { display: inline-flex !important; }
        }
        @media (max-width: 767px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; margin-right: 8px !important; }
          .nav-register-desktop {
            display: inline-flex !important;
            font-size: 10px !important;
            padding: 7px 12px !important;
            letter-spacing: 0.07em !important;
          }
        }
      `}</style>
    </>
  );
}
