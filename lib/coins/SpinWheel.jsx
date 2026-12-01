"use client";
import { useState } from "react";

const SEGMENTS = [
  { label: "0", coins: 0, color: "#e2e8f0", text: "#64748b" },
  { label: "5", coins: 5, color: "#fde047", text: "#854d0e" },
  { label: "10", coins: 10, color: "#86efac", text: "#14532d" },
  { label: "20", coins: 20, color: "#93c5fd", text: "#1e3a8a" },
  { label: "40", coins: 40, color: "#c4b5fd", text: "#4c1d95" },
  { label: "60", coins: 60, color: "#f9a8d4", text: "#831843" },
  { label: "100", coins: 100, color: "#fca5a5", text: "#7f1d1d" },
];

// 40 = 5%, 60 = 2%, 100 = 1% - Full Secure
const WEIGHTS = [30, 30, 20, 12, 5, 2, 1]; // 0,5,10,20,40,60,100

export default function SpinWheel({ alreadySpun, onWin }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winCoins, setWinCoins] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [flyingCoins, setFlyingCoins] = useState([]);
  const [coinBurst, setCoinBurst] = useState(false);
  const [progress, setProgress] = useState(0);

  const playTick = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 800; osc.type = "square";
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.start(); osc.stop(ctx.currentTime + 0.06);
    } catch(e) {}
  };

  const playWin = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      // Advance Win Sound - Rising + Coin Ding
      [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => {
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = f; osc.type = "sine";
        const t = ctx.currentTime + i * 0.12;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.start(t); osc.stop(t + 0.45);
      });
      // Coin Shower Sound
      for(let i=0; i<8; i++){
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 1500 + Math.random()*800; o.type = "triangle";
        const t = ctx.currentTime + 0.6 + i * 0.08;
        g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        o.start(t); o.stop(t + 0.15);
      }
    } catch(e) {}
  };

  const getWeightedIndex = () => {
    let r = Math.random() * 100;
    for (let i = 0; i < WEIGHTS.length; i++) {
      if (r < WEIGHTS[i]) return i;
      r -= WEIGHTS[i];
    }
    return 0;
  };

  const launchFlyingCoins = (amount) => {
    if (amount <= 0) return;
    setCoinBurst(true);
    // 14 Coins fly up with different paths
    const arr = Array.from({ length: 14 }, (_, i) => ({
      id: Date.now() + i,
      left: 20 + Math.random() * 60,
      delay: i * 0.07,
      flyX: (Math.random() * 160 - 80),
      size: 22 + Math.random() * 18,
      rotate: Math.random() * 720 - 360,
    }));
    setFlyingCoins(arr);
    setTimeout(() => { setFlyingCoins([]); setCoinBurst(false); }, 2600);
  };

  const handleSpin = () => {
    if (spinning || alreadySpun) return;
    setSpinning(true);
    setWinCoins(null);
    setShowConfetti(false);
    setProgress(0);

    const winIndex = getWeightedIndex();
    const wonCoins = SEGMENTS[winIndex].coins;

    // 🔥 8-10 SEC SPIN - 9 Full Rounds = ~9.2 Sec
    const segAngle = 360 / SEGMENTS.length;
    const targetAngle = 360 * 9 + (360 - winIndex * segAngle - segAngle / 2);
    setRotation(prev => prev + targetAngle);

    // Progress Bar - 0 to 100 in 9.2 sec
    const startTime = Date.now();
    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min(100, Math.floor((elapsed / 9200) * 100));
      setProgress(p);
      if (p >= 100) clearInterval(progressTimer);
    }, 100);

    // Tick Sound - Fast at start, Slow at end (Real Wheel Feel)
    let tickCount = 0;
    const tickTimer = setInterval(() => {
      playTick();
      tickCount++;
      // Slow down ticks as wheel slows
      if (tickCount > 30) { clearInterval(tickTimer); }
    }, 180);
    // Extra ticks in last 2 sec - Slow tick
    setTimeout(() => {
      const slowTicks = setInterval(() => playTick(), 450);
      setTimeout(() => clearInterval(slowTicks), 2000);
    }, 7000);

    setTimeout(() => {
      setSpinning(false);
      setWinCoins(wonCoins);
      setProgress(100);
      if (wonCoins > 0) {
        playWin();
        setShowConfetti(true);
        launchFlyingCoins(wonCoins);
        setTimeout(() => setShowConfetti(false), 3500);
      }
      if (onWin) onWin(wonCoins);
    }, 9200); // 9.2 Seconds - User will stay
  };

  return (
    <div style={{ background: "linear-gradient(135deg,#1e1b4b,#6d28d9,#db2777)", borderRadius: 18, padding: 18, textAlign: "center", color: "#fff", position: "relative", overflow: "hidden", boxShadow: "0 14px 36px rgba(124,58,237,.4)" }}>
      <style>{`
        @keyframes bzCoinPop { 0%{transform:scale(.5) translateY(20px);opacity:0} 60%{transform:scale(1.15) translateY(-8px);opacity:1} 100%{transform:scale(1) translateY(0);opacity:1} }
        @keyframes bzConfetti { 0%{transform:translateY(0) rotate(0deg);opacity:1} 100%{transform:translateY(220px) rotate(720deg);opacity:0} }
        @keyframes bzGlow { 0%,100%{box-shadow:0 0 0 0 rgba(253,224,71,.7)} 50%{box-shadow:0 0 0 10px rgba(253,224,71,0)} }
        @keyframes bzFlyCoin { 0%{transform:translateY(0) translateX(0) rotate(0deg) scale(1);opacity:1} 40%{transform:translateY(-140px) translateX(var(--flyX)) rotate(360deg) scale(1.4);opacity:1} 100%{transform:translateY(-320px) translateX(calc(var(--flyX) * 1.5)) rotate(720deg) scale(0.2);opacity:0} }
        @keyframes bzBurst { 0%{transform:scale(0);opacity:1} 60%{transform:scale(1.4);opacity:1} 100%{transform:scale(1);opacity:1} }
        @keyframes bzPulseText { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
      `}</style>

      {/* FLYING COINS - Upar Udte Hue */}
      {flyingCoins.map(c => (
        <div key={c.id} style={{ position: "absolute", bottom: "15%", left: `${c.left}%`, fontSize: c.size, zIndex: 50, pointerEvents: "none", animation: `bzFlyCoin 1.9s ease-in forwards`, animationDelay: `${c.delay}s`, ["--flyX"]: `${c.flyX}px` }}>🪙</div>
      ))}

      {/* COIN BURST CENTER */}
      {coinBurst && (
        <div style={{ position: "absolute", top: "38%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 51, pointerEvents: "none", animation: "bzBurst 0.6s ease both", fontSize: 52 }}>💥🪙💥</div>
      )}

      <div style={{ fontSize: 17, fontWeight: 900, animation: spinning ? "bzPulseText 1s infinite" : "none" }}>🎡 DAILY SPIN & WIN</div>
      <div style={{ fontSize: 12, opacity: .85, marginTop: 2 }}>{spinning ? `⏳ Spinning... ${progress}% — Please Wait, Your Reward Is Coming!` : "Sui jis number pe rukegi, wahi coins milenge!"}</div>

      {/* PROGRESS BAR - 9 Sec Wala */}
      {spinning && (
        <div style={{ background: "rgba(255,255,255,0.25)", height: 8, borderRadius: 999, marginTop: 10, overflow: "hidden" }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg,#fde047,#f97316,#ec4899)", borderRadius: 999, transition: "width 0.1s linear" }} />
        </div>
      )}

      <div style={{ position: "relative", width: 230, height: 230, margin: "16px auto 10px" }}>
        <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", zIndex: 5, fontSize: 34, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.4))" }}>👇</div>
        <div style={{
          width: "100%", height: "100%", borderRadius: "50%", border: "6px solid #fde047",
          background: `conic-gradient(${SEGMENTS.map((s, i) => `${s.color} ${i * (360 / SEGMENTS.length)}deg ${(i + 1) * (360 / SEGMENTS.length)}deg`).join(",")})`,
          transform: `rotate(${rotation}deg)`,
          transition: spinning ? "transform 9.2s cubic-bezier(0.12, 0.8, 0.08, 1)" : "none",
          position: "relative", boxShadow: spinning ? "0 0 0 6px #fff, 0 0 35px rgba(253,224,71,0.8)" : "0 0 0 6px #fff, 0 14px 30px rgba(0,0,0,.4)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          {SEGMENTS.map((s, i) => {
            const ang = i * (360 / SEGMENTS.length) + (360 / SEGMENTS.length) / 2;
            return (
              <div key={i} style={{ position: "absolute", transform: `rotate(${ang}deg) translateY(-88px)`, fontWeight: 900, fontSize: 15, color: s.text, textShadow: "0 1px 0 #fff" }}>
                {s.coins === 0 ? "😢 0" : `🪙 ${s.coins}`}
              </div>
            );
          })}
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: "0 6px 16px rgba(0,0,0,.3)", zIndex: 2, transform: spinning ? "scale(1.1)" : "scale(1)", transition: "transform 0.3s" }}>{spinning ? "🌀" : "🎯"}</div>
        </div>
        {showConfetti && (
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
            {["🎉","🪙","✨","💰","🎊","⭐","🪙","🎉"].map((e, i) => (
              <span key={i} style={{ position: "absolute", left: `${5 + i * 12}%`, top: 0, fontSize: 22, animation: `bzConfetti ${1 + i * 0.2}s ease-in forwards` }}>{e}</span>
            ))}
          </div>
        )}
      </div>

      {winCoins !== null && (
        <div style={{ animation: "bzCoinPop .5s ease both", background: winCoins > 0 ? "#22c55e" : "#64748b", padding: "10px 16px", borderRadius: 12, fontWeight: 900, fontSize: 17, marginBottom: 10, boxShadow: winCoins > 0 ? "0 0 25px rgba(34,197,94,0.6)" : "none" }}>
          {winCoins > 0 ? `🎉 YOU WON +${winCoins} COINS! 🪙 — Coins Flew Up With Sound!` : `😢 Better Luck Tomorrow! 0 Coins`}
        </div>
      )}

      <button
        onClick={handleSpin}
        disabled={spinning || alreadySpun}
        onMouseEnter={(e) => { if(!spinning && !alreadySpun) e.target.style.transform = "scale(1.06)"; }}
        onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; }}
        style={{
          background: alreadySpun ? "#94a3b8" : spinning ? "#64748b" : "linear-gradient(135deg,#fde047,#f97316)",
          color: alreadySpun || spinning ? "#fff" : "#7c2d12",
          border: "none", padding: "13px 34px", borderRadius: 999, fontWeight: 900, fontSize: 16,
          cursor: alreadySpun || spinning ? "not-allowed" : "pointer",
          animation: !alreadySpun && !spinning ? "bzGlow 1.8s infinite" : "none",
          transition: ".2s",
        }}
      >
        {alreadySpun ? "✅ Already Spun Today" : spinning ? `🌀 Spinning... ${progress}% — WAIT!` : "🎡 SPIN NOW"}
      </button>
      <div style={{ fontSize: 11, marginTop: 8, opacity: .8 }}>Daily 1 Free Spin • Wheel Spins For 9 Seconds • Redeem Min 800 Coins = ₹40 • Kal fir try karo</div>
    </div>
  );
}
