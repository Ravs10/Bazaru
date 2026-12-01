"use client";

const WHATSAPP_NUMBER = "918299746179";

export default function HireMe() {
  return (
    <section className="w-full px-3 my-6">
      <div className="w-full bg-gradient-to-br from-orange-500 via-[#ff6b00] to-[#ff3c00] rounded-[32px] overflow-hidden px-4 py-8 md:px-8 max-w-[1020px] mx-auto">

        {/* TOP PART */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full text-[12px] font-black tracking-widest">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            AVAILABLE FOR NEW PROJECTS
          </div>

          <h2 className="text-[38px] md:text-5xl font-black leading-[0.95] text-black mt-4">
            Got an Idea?<br />
            <span className="text-white">Let's Build It.</span>
          </h2>

          <p className="text-black/90 font-medium mt-3 text-[15px] leading-relaxed max-w-[600px] mx-auto">
            <b>VELORA</b> doesn't just build apps. <b>VELORA</b> builds <b>money-making tools, high-converting websites, SaaS & automation systems</b> that save time & make you money.
          </p>

          {/* PILLS - Yehi 2,3 me hai, 1 me nahi tha */}
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {["Custom Tools","Websites","Web Apps","Mobile Apps","SaaS","AI Tools","SaaS Boilerplate"].map((t) => (
              <span key={t} className="bg-black text-white text-[13px] font-bold px-4 py-2 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        {/* BLACK CARD */}
        <div className="bg-black rounded-[24px] p-6 md:p-7 mt-7 border border-white/10 shadow-2xl">
          <h3 className="text-[22px] font-black text-white leading-tight">What VELORA Can Do For You <span>👇</span></h3>
          <ul className="mt-4 space-y-4 text-[15px] text-zinc-300">
            <li className="flex gap-2"><span className="text-orange-500">✓</span><span><b className="text-white">Custom Business Tools</b> — Like Lorem Pro - 26+ Tools Suite</span></li>
            <li className="flex gap-2"><span className="text-orange-500">✓</span><span><b className="text-white">Lightning Fast Websites</b> — Next.js, SEO Ready</span></li>
            <li className="flex gap-2"><span className="text-orange-500">✓</span><span><b className="text-white">Web & Mobile Apps</b> — Idea to Play Store</span></li>
            <li className="flex gap-2"><span className="text-orange-500">✓</span><span><b className="text-white">SaaS Boilerplate Kits</b> — Auth + Payments + Dashboard, Launch in 48H</span></li>
          </ul>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Ravish,%20I%20want%20to%20build%20a%20project!`} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-black text-center py-3.5 rounded-full font-black text-[15px]">WhatsApp</a>
            <a href="mailto:hello@velora.dev" className="bg-white text-black text-center py-3.5 rounded-full font-black text-[15px]">Email</a>
          </div>
          <p className="text-center text-[12px] text-zinc-500 mt-3">⚡ REPLY IN 2 HOURS • 100% CONFIDENTIAL</p>
        </div>

        {/* VR LOGO CARD - Yehi sabse important hai, 1 me nahi tha */}
        <div className="relative mt-6">
          <div className="absolute -top-3 right-3 z-10 bg-red-600 text-white text-[12px] font-black px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span> LIVE
          </div>
          <a href="https://velora.pages.dev" target="_blank" rel="noopener noreferrer" className="block bg-black rounded-[24px] p-5 border border-orange-500/50 text-center shadow-[0_0_40px_rgba(255,107,0,0.3)]">
            {/* Agar logo.png public me hai to ye dikhega */}
            <img src="/logo-dark.png" alt="VELORA" className="w-full max-w-[280px] mx-auto rounded-lg" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <p className="text-orange-400 font-black tracking-[0.2em] text-[14px] mt-4">CLICK TO VISIT VELORA CLOUD →</p>
          </a>
        </div>

      </div>
    </section>
  );
}
