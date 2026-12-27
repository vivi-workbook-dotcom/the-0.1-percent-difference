import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown } from "lucide-react";
import { summits } from "../data/summits";

export function ConferencesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      style={{ position: "relative" }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="conferences-menu"
        onClick={() => setOpen(o => !o)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "Poppins, sans-serif",
          fontSize: 11,
          fontWeight: 600,
          color: open || pathname.startsWith("/summits") ? "#f6584b" : "#f4f3ef",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: 0,
        }}
      >
        Conferences
        <ChevronDown size={13} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }} />
      </button>

      {open && (
        <div
          id="conferences-menu"
          style={{
            position: "absolute",
            top: "calc(100% + 18px)",
            right: 0,
            minWidth: 280,
            background: "#0a0a0a",
            border: "1px solid rgba(244,243,239,0.08)",
            borderTop: "2px solid #f6584b",
            padding: 8,
          }}
        >
          {summits.map(s => (
            <Link key={s.path} to={s.path} className="conference-item" onClick={() => setOpen(false)}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</span>
              <span style={{ fontSize: 11, opacity: 0.45 }}>{s.date} · {s.venue}</span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .conference-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 12px 14px;
          font-family: Poppins, sans-serif;
          color: #f4f3ef;
          text-decoration: none;
        }
        .conference-item:hover, .conference-item:focus-visible { background: rgba(246,88,75,0.1); }
      `}</style>
    </div>
  );
}
