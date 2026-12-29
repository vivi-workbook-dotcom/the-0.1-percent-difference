import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { ConferencesMenu } from "./ConferencesMenu";
import { summits } from "../data/summits";
import { useHasUpcomingEvents } from "../hooks/useHasUpcomingEvents";

interface NavbarProps {
  /** Height of anything fixed above the bar (the announcement ribbon). */
  offsetTop?: number;
}

export function Navbar({ offsetTop = 0 }: NavbarProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const hasEvents = useHasUpcomingEvents();
  // The same menu on every page; each link goes to a homepage section.
  const links = [
    ...(hasEvents ? [{ label: "Events", id: "events" }] : []),
    { label: "Formats", id: "formats" },
    { label: "Community", id: "people" },
    { label: "The Show", id: "podcast" },
  ];
  const goTo = (id: string) => navigate({ pathname: "/", hash: id }, { replace: pathname === "/" });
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
          </div>
        </div>
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .nav-links-desktop { display: flex !important; }
          .nav-hamburger { display: none !important; }
          .nav-mobile-drawer { display: none !important; }
        }
        @media (max-width: 767px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; margin-right: 8px !important; }
        }
      `}</style>
    </>
  );
}
