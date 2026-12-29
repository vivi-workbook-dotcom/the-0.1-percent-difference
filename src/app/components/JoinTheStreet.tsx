import { ArrowUpRight, Instagram, MessageCircle, Youtube } from "lucide-react";
import { motion } from "motion/react";
import { social } from "../data/social";
import { SectionHeading } from "./SectionHeading";

const photos = ["/hero/meetup-booth.jpg", "/hero/crowd.jpg", "/hero/workshop-table.jpg"];
// Sample lines that show the kind of chat to expect, not quotes from members.
const bubbles = ["Who's coming Saturday?", "Count me in 🙌", "Save me a seat!"];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
} as const;

export function JoinTheStreet() {
  return (
    <section id="join" className="join">
      <div className="join-inner">
        <SectionHeading>Join <span style={{ color: "#f6584b" }}>the street</span></SectionHeading>

        <motion.div className="join-grid" {...reveal}>
          <a href={social.instagram} {...external} className="join-card join-instagram">
            <div className="join-stack" aria-hidden="true">
              {photos.map(src => <img key={src} src={src} alt="" loading="lazy" />)}
            </div>
            <div className="join-copy">
              <span className="join-label"><Instagram size={16} /> Instagram</span>
              <h3>See what happens in the room</h3>
              <p>Event photos, moments and what's coming next.</p>
              <span className="join-cta">Follow @theproductstreet <ArrowUpRight size={14} /></span>
            </div>
          </a>

          <a href={social.whatsapp} {...external} className="join-card join-whatsapp">
            <div className="join-chat" aria-hidden="true">
              {bubbles.map(text => <span key={text}>{text}</span>)}
            </div>
            <div className="join-copy">
              <span className="join-label"><MessageCircle size={16} /> WhatsApp</span>
              <h3>Keep talking between events</h3>
              <span className="join-cta">Join the community <ArrowUpRight size={14} /></span>
            </div>
          </a>

          <a href={social.youtube} {...external} className="join-card join-youtube">
            <div className="join-copy">
              <span className="join-label"><Youtube size={16} /> YouTube</span>
              <h3>Catch past conversations</h3>
              <span className="join-cta">Watch the show <ArrowUpRight size={14} /></span>
            </div>
          </a>
        </motion.div>
      </div>

      <style>{`
        .join { background: #000; padding: 96px 40px; border-top: 1px solid rgba(244,243,239,0.06); font-family: Poppins, sans-serif; }
        .join-inner { max-width: 1080px; margin: 0 auto; }
        .join-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); grid-template-rows: auto auto; gap: 20px; }
        .join-card { display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; border-radius: 24px; border: 1px solid rgba(244,243,239,0.12); color: #f4f3ef; text-decoration: none; transition: transform 0.25s ease, border-color 0.25s ease; }
        .join-card:hover, .join-card:focus-visible { transform: translateY(-3px); }
        .join-instagram { grid-row: span 2; justify-content: space-between; background: linear-gradient(145deg, rgba(131,58,180,0.45), rgba(253,29,29,0.28) 55%, rgba(252,176,69,0.3)); }
        .join-instagram:hover, .join-instagram:focus-visible { border-color: #f6584b; }
        .join-whatsapp { background: linear-gradient(145deg, rgba(37,211,102,0.22), rgba(37,211,102,0.04)); }
        .join-whatsapp:hover, .join-whatsapp:focus-visible { border-color: #25d366; }
        .join-youtube { background: linear-gradient(145deg, rgba(255,0,0,0.2), rgba(255,0,0,0.03)); }
        .join-youtube:hover, .join-youtube:focus-visible { border-color: #ff4a4a; }
        .join-copy { padding: 28px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
        .join-label { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; }
        .join-copy h3 { font: 900 24px/1.2 Montserrat, sans-serif; letter-spacing: -0.02em; margin: 0; }
        .join-copy p { font-size: 14px; line-height: 1.7; opacity: 0.75; margin: 0; }
        .join-cta { display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; background: #f4f3ef; color: #000; border-radius: 999px; padding: 11px 18px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
        .join-stack { position: relative; flex: 1; min-height: 290px; }
        .join-stack img { position: absolute; top: 50%; left: 50%; width: 52%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; border: 3px solid #f4f3ef; box-shadow: 0 16px 40px rgba(0,0,0,0.5); transition: transform 0.4s cubic-bezier(0.16,1,0.3,1); }
        .join-stack img:nth-child(1) { transform: translate(-72%, -52%) rotate(-7deg); }
        .join-stack img:nth-child(2) { transform: translate(-28%, -56%) rotate(6deg); }
        .join-stack img:nth-child(3) { transform: translate(-50%, -40%) rotate(-1deg); }
        .join-card:hover img:nth-child(1), .join-card:focus-visible img:nth-child(1) { transform: translate(-88%, -58%) rotate(-12deg); }
        .join-card:hover img:nth-child(2), .join-card:focus-visible img:nth-child(2) { transform: translate(-12%, -64%) rotate(11deg); }
        .join-card:hover img:nth-child(3), .join-card:focus-visible img:nth-child(3) { transform: translate(-50%, -32%) rotate(0deg) scale(1.06); }
        .join-chat { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 24px 28px 0; }
        .join-chat span { background: rgba(244,243,239,0.1); border-radius: 14px 14px 14px 4px; padding: 8px 14px; font-size: 13px; animation: join-pop 6s ease infinite both; }
        .join-chat span:nth-child(2) { align-self: flex-end; background: #005c4b; border-radius: 14px 14px 4px 14px; animation-delay: 0.7s; }
        .join-chat span:nth-child(3) { animation-delay: 1.4s; }
        @keyframes join-pop { 0% { opacity: 0; transform: translateY(8px) scale(0.95); } 6%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
        @media (max-width: 800px) {
          .join-grid { grid-template-columns: minmax(0, 1fr); }
          .join-instagram { grid-row: auto; }
          .join-stack { min-height: 230px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .join-card, .join-stack img { transition: none; }
          .join-chat span { animation: none; }
        }
      `}</style>
    </section>
  );
}
