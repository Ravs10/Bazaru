"use client";

const WHATSAPP_NUMBER = "918299746179";
const VELORA_LINK = "https://velora-cloud.run4ravish.workers.dev";

export default function HireMe() {
  const pills = ["Custom Tools","Websites","Web Apps","Mobile Apps","SaaS","AI Tools","SaaS Boilerplate"];

  return (
    <div style={{ padding: "0 12px", margin: "24px 0" }}>
      {/* ORANGE BOX */}
      <div style={{ background: "linear-gradient(135deg,#ff7a00,#ff6b00,#ff3c00)", borderRadius: 28, padding: "28px 16px", maxWidth: 1020, margin: "0 auto", overflow: "hidden" }}>

        {/* TOP */}
        <div style={{ textAlign: "center" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#000", color: "#fff", padding: "7px 16px", borderRadius: 999, fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>
            <span style={{ width: 9, height: 9, background: "#4ade80", borderRadius: "50%", display: "inline-block" }}></span>
            AVAILABLE FOR NEW PROJECTS
          </span>

          <h2 style={{ fontSize: 38, fontWeight: 900, lineHeight: 1, color: "#000", margin: "16px 0 10px" }}>
            Got an Idea?<br />
            <span style={{ color: "#fff" }}>Let's Build It.</span>
          </h2>

          <p style={{ color: "#111", fontSize: 15, fontWeight: 500, lineHeight: 1.5, maxWidth: 600, margin: "0 auto" }}>
            <b>VELORA</b> doesn't just build apps. <b>VELORA</b> builds <b>money-making tools, high-converting websites, SaaS & automation systems</b> that save time & make you money.
          </p>

          {/* PILLS */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 18 }}>
            {pills.map((t) => (
              <span key={t} style={{ background: "#000", color: "#fff", fontSize: 13, fontWeight: 700, padding: "8px 16px", borderRadius: 999 }}>{t}</span>
            ))}
          </div>
        </div>

        {/* BLACK CARD */}
        <div style={{ background: "#000", borderRadius: 24, padding: 22, marginTop: 26 }}>
          <h3 style={{ color: "#fff", fontSize: 22, fontWeight: 900, margin: 0, lineHeight: 1.2 }}>What VELORA Can Do For You 👇</h3>
          <div style={{ marginTop: 16, display: "grid", gap: 16 }}>
            {[
              ["Custom Business Tools", "Like Lorem Pro - 26+ Tools Suite"],
              ["Lightning Fast Websites", "Next.js, SEO Ready"],
              ["Web & Mobile Apps", "Idea to Play Store"],
              ["SaaS Boilerplate Kits", "Auth + Payments + Dashboard, Launch in 48H"],
            ].map(([a, b]) => (
              <div key={a} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.4 }}>
                <span style={{ color: "#ff7a00", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#d4d4d8" }}><b style={{ color: "#fff" }}>{a}</b> — {b}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 22 }}>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Ravish,%20I%20want%20to%20build%20a%20project!`} target="_blank" rel="noopener noreferrer" style={{ background: "#25D366", color: "#000", textAlign: "center", padding: "14px 0", borderRadius: 999, fontWeight: 900, fontSize: 15, textDecoration: "none" }}>WhatsApp</a>
            <a href="mailto:hello@velora.dev" style={{ background: "#fff", color: "#000", textAlign: "center", padding: "14px 0", borderRadius: 999, fontWeight: 900, fontSize: 15, textDecoration: "none" }}>Email</a>
          </div>
          <p style={{ textAlign: "center", color: "#71717a", fontSize: 12, margin: "12px 0 0" }}>⚡ REPLY IN 2 HOURS • 100% CONFIDENTIAL</p>
        </div>

        {/* VR LOGO CARD - Bina logo.png ke bhi chalega */}
        <div style={{ position: "relative", marginTop: 22 }}>
          <span style={{ position: "absolute", top: -12, right: 12, zIndex: 2, background: "#dc2626", color: "#fff", fontSize: 12, fontWeight: 900, padding: "6px 12px", borderRadius: 999, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, background: "#fff", borderRadius: "50%", display: "inline-block" }}></span> LIVE
          </span>
          <a href={VELORA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "block", background: "#000", borderRadius: 22, padding: "22px 16px", border: "1px solid #ff7a00", textAlign: "center", textDecoration: "none", boxShadow: "0 0 40px rgba(255,107,0,0.35)" }}>
            {/* VR LOGO - Image ki zaroorat nahi, text se bana hai */}
            <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1, letterSpacing: -4 }}>
              <span style={{ color: "#ff7a00" }}>V</span><span style={{ color: "#fff" }}>R</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 4, marginTop: 6 }}>
              <span style={{ color: "#fff" }}>VELO</span><span style={{ color: "#ff7a00" }}>RA</span>
            </div>
            <div style={{ color: "#71717a", fontSize: 9, letterSpacing: 2, marginTop: 2 }}>FOUNDED BY <span style={{ color: "#fff" }}>YADAV RAVISH</span></div>
            <p style={{ color: "#ff8c2e", fontWeight: 900, letterSpacing: 2, fontSize: 13, margin: "16px 0 0" }}>CLICK TO VISIT VELORA CLOUD →</p>
          </a>
        </div>

      </div>
    </div>
  );
}
