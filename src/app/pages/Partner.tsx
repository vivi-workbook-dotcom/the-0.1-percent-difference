import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SectionHeading } from "../components/SectionHeading";
import { useHasUpcomingEvents } from "../hooks/useHasUpcomingEvents";

const interests = ["Host an event", "Sponsor an event", "Both"];
const timelines = ["In the next 1–2 months", "In 3–6 months", "Later / just exploring"];
const budgets = ["Under ₹50,000", "₹50,000 – ₹2 lakh", "Above ₹2 lakh", "In-kind (venue, food, products)", "Not sure yet"];

export function Partner() {
  const hasEvents = useHasUpcomingEvents();
  const [params] = useSearchParams();
  const [interest, setInterest] = useState(params.get("type") === "host" ? interests[0] : "");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Partner with us | The Product Street";
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const response = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      setStatus("sent");
    } catch (e) {
      setError(e instanceof Error && !(e instanceof SyntaxError) ? e.message : "We could not send your enquiry.");
      setStatus("failed");
    }
  }

  return (
    <>
      <Navbar />
      <section className="partner">
        <div className="partner-inner">
          <SectionHeading>Partner <span style={{ color: "#f6584b" }}>with us</span></SectionHeading>

          {status === "sent" ? (
            <p role="status" className="partner-intro">Thank you. We have your enquiry and will get back to you by email.</p>
          ) : (
            <>
              <p className="partner-intro">Host a room with us or sponsor one. Tell us what you have in mind and we will get back to you.</p>
              <form onSubmit={submit}>
                <fieldset>
                  <legend>I want to *</legend>
                  {interests.map(option => (
                    <label key={option} className="partner-choice">
                      <input type="radio" name="interest" value={option} required checked={interest === option} onChange={() => setInterest(option)} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                <label>Name *<input name="name" required maxLength={100} autoComplete="name" /></label>
                <label>Work email *<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
                <label>Company *<input name="company" required maxLength={150} autoComplete="organization" /></label>
                <label>Role *<input name="role" required maxLength={100} autoComplete="organization-title" /></label>
                <label>Phone / WhatsApp<input name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
                <label>Timeline
                  <select name="timeline" defaultValue="">
                    <option value="">Select one</option>
                    {timelines.map(t => <option key={t}>{t}</option>)}
                  </select>
                </label>
                {(interest === interests[1] || interest === interests[2]) && (
                  <label className="partner-wide">Sponsorship budget
                    <select name="budget" defaultValue="">
                      <option value="">Select one</option>
                      {budgets.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </label>
                )}
                <label className="partner-wide">What do you have in mind? *
                  <textarea name="message" required maxLength={3000} rows={5} placeholder="Audience you want to reach, format, city, anything else" />
                </label>
                <input name="website" className="partner-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <p className="partner-wide partner-note">We use these details only to reply to your enquiry.</p>
                {status === "failed" && (
                  <p role="alert" className="partner-wide partner-error">
                    {error} Please try again, or message us on <a href="https://linkedin.com/in/vethavarshini" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
                  </p>
                )}
                <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
              </form>
            </>
          )}
        </div>
      </section>
      <Footer variant="home" hasEvents={hasEvents} />

      <style>{`
        .partner { background: #000; padding: 156px 40px 96px; min-height: 80vh; font-family: Poppins, sans-serif; color: #f4f3ef; }
        .partner-inner { max-width: 720px; margin: 0 auto; }
        .partner-intro { font-size: 15px; line-height: 1.8; opacity: 0.65; margin: -16px 0 36px; }
        .partner form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
        .partner fieldset { grid-column: 1 / -1; border: 0; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; }
        .partner legend, .partner label { font-size: 12px; font-weight: 600; }
        .partner legend { margin-bottom: 10px; }
        .partner label { display: flex; flex-direction: column; gap: 8px; }
        .partner label.partner-choice { flex-direction: row; align-items: center; border: 1px solid rgba(244,243,239,0.2); padding: 12px 16px; cursor: pointer; }
        .partner label.partner-choice:has(:checked) { border-color: #f6584b; }
        .partner input[type="radio"] { accent-color: #f6584b; }
        .partner input:not([type="radio"]), .partner select, .partner textarea { width: 100%; background: #0a0a0a; color: #f4f3ef; border: 1px solid rgba(244,243,239,0.18); border-radius: 2px; padding: 12px 14px; font: 400 16px Poppins, sans-serif; }
        .partner .partner-wide { grid-column: 1 / -1; }
        .partner input.partner-trap { position: absolute; left: -9999px; width: 1px; }
        .partner-note { font-size: 12px; opacity: 0.45; margin: 0; }
        .partner-error { font-size: 13px; color: #f6584b; margin: 0; }
        .partner-error a { color: #f4f3ef; }
        .partner button[type="submit"] { justify-self: start; background: #f6584b; color: #000; border: 0; border-radius: 2px; padding: 14px 28px; font: 700 12px Poppins, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; }
        .partner button[type="submit"]:disabled { opacity: 0.6; cursor: default; }
        @media (max-width: 640px) { .partner form { grid-template-columns: 1fr; } .partner form > label { grid-column: 1 / -1; } }
      `}</style>
    </>
  );
}
