export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: "Montserrat, sans-serif",
      fontSize: "clamp(32px, 4.5vw, 56px)",
      fontWeight: 900,
      color: "#f4f3ef",
      letterSpacing: "-0.03em",
      lineHeight: 1.05,
      margin: "0 0 40px",
    }}>
      {children}
    </h2>
  );
}
