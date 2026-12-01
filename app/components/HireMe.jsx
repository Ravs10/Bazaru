"use client";

const WHATSAPP_NUMBER = "918299746179";

export default function HireMe() {
  return (
    <section id="contact" style={{ width: "100%", background: "linear-gradient(135deg,#f97316,#ea580c,#dc2626)", padding: "32px 16px", borderRadius: 24, maxWidth: 1020, margin: "32px auto" }}>
      <div style={{ display: "grid", gap: 24 }}>
        <div style={{ textAlign: "center" }}>
          <span style={{ background: "#000", color: "#fff", padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>AVAILABLE FOR NEW PROJECTS</span>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: "#000", margin: "14px 0 6px", lineHeight: 1 }}>Got an Idea?<br /><span style={{ color: "#fff" }}>Let's Build It.</span></h2>
          <p style={{ color: "#000", fontSize: 14, fontWeight: 500 }}>VELORA builds money-making tools, high-converting websites, SaaS & automation systems.</p>
        </div>
        <div style={{ background: "#000", borderRadius: 20, padding: 20 }}>
          <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 900, margin: 0 }}>What VELORA Can Do For You</h3>
          <ul style={{ color: "#d4d4d8", fontSize: 13, lineHeight: 2, paddingLeft: 18, margin: "10px 0" }}>
            <li><b style={{ color: "#fff" }}>Custom Business Tools</b> — Like Lorem Pro - 26+ Tools</li>
            <li><b style={{ color: "#fff" }}>Lightning Fast Websites</b> — Next.js, SEO Ready</li>
            <li><b style={{ color: "#fff" }}>Web & Mobile Apps</b> — Idea to Play Store</li>
            <li><b style={{ color: "#fff" }}>SaaS Boilerplate Kits</b> — Launch in 48H</li>
          </ul>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Ravish,%20I%20want%20to%20build%20a%20project!`} target="_blank" rel="noopener noreferrer" style={{ background: "#25D366", color: "#000", textAlign: "center", padding: 12, borderRadius: 999, fontWeight: 800, fontSize: 13, textDecoration: "none" }}>WhatsApp</a>
            <a href="mailto:hello@velora.dev" style={{ background: "#fff", color: "#000", textAlign: "center", padding: 12, borderRadius: 999, fontWeight: 800, fontSize: 13, textDecoration: "none" }}>Email</a>
          </div>
          <p style={{ textAlign: "center", color: "#71717a", fontSize: 11, marginTop: 10 }}>REPLY IN 2 HOURS • 100% CONFIDENTIAL</p>
        </div>
      </div>
    </section>
  );
}
