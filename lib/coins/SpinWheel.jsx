"use client";
import { useState, useRef } from "react";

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
      [523, 659, 784, 1046].forEach((f, i) => {
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = f; osc.type = "sine";
        const t = ctx.currentTime + i * 0.12;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        osc.start(t); osc.stop(t + 0.45);
      });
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

  const handleSpin = () => {
    if (spinning || alreadySpun) return;
    setSpinning(true);
    setWinCoins(null);
    setShowConfetti(false);

    let winIndex = getWeightedIndex();
    let wonCoins = SEGMENTS[winIndex].coins;

    // 🔒 DAILY CAP - 60 / 100 din me 1 baar se jyada nahi
    const today = new Date().toDateString();
    const capKey = `bazaru_bigwin_${today}`;
    const bigWinAlready = localStorage.getItem(capKey);

    if ((wonCoins === 60 || wonCoins === 100) && bigWinAlready) {
      // Cap full hai -> 10 coin me convert
      winIndex = 2; // 10 wala segment
      wonCoins = 10;
    }
    if (wonCoins === 60 || wonCoins === 100) {
      localStorage.setItem(capKey, "1");
    }

    const segAngle = 360 / SEGMENTS.length;
    const targetAngle = 360 * 5 + (360 - winIndex * segAngle - segAngle / 2);
    setRotation(targetAngle);

    let ticks = 0;
    const tickInterval = setInterval(() => { playTick(); ticks++; if (ticks > 25) clearInterval(tickInterval); }, 120);

    setTimeout(() => {
      setSpinning(false);
      setWinCoins(wonCoins);
      if (wonCoins > 0) {
        playWin();
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
      if (onWin) onWin(wonCoins);
    }, 4200);
  };

  return (
    <div style={{ background: "linear-gradient(135deg,#1e1b4b,#6d28d9,#db2777)", borderRadius: 18, padding: 18, textAlign: "center", color: "#fff", position: "relative", overflow: "hidden", boxShadow: "0 14px 36px rgba(124,58,237,.4)" }}>
      <style>{`
        @keyframes bzCoinPop { 0%{transform:scale(.5) translateY(20px);opacity:0} 60%{transform:scale(1.15) translateY(-8px);opacity:1} 100%{transform:scale(1) translateY(0);opacity:1} }
        @keyframes bzConfetti { 0%{transform:translateY(0) rotate(0deg);opacity:1} 100%{transform:translateY(180px) rotate(720deg);opacity:0} }
        @keyframes bzGlow { 0%,100%{box-shadow:0 0 0 0 rgba(253,224,71,.7)} 50%{box-shadow:0 0 0 10px rgba(253,224,71,0)} }
      `}</style>

      <div style={{ fontSize: 17, fontWeight: 900 }}>🎡 DAILY SPIN & WIN</div>
      <div style={{ fontSize: 12, opacity: .85, marginTop: 2 }}>Sui jis number pe rukegi, wahi coins milenge!</div>

      <div style={{ position: "relative", width: 230, height: 230, margin: "16px auto 10px" }}>
        <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", zIndex: 5, fontSize: 34, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.4))" }}>👇</div>
        <div style={{
          width: "100%", height: "100%", borderRadius: "50%", border: "6px solid #fde047",
          background: `conic-gradient(${SEGMENTS.map((s, i) => `${s.color} ${i * (360 / SEGMENTS.length)}deg ${(i + 1) * (360 / SEGMENTS.length)}deg`).join(",")})`,
          transform: `rotate(${rotation}deg)`,
          transition: spinning ? "transform 4.2s cubic-bezier(0.12, 0.8, 0.08, 1)" : "none",
          position: "relative", boxShadow: "0 0 0 6px #fff, 0 14px 30px rgba(0,0,0,.4)",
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
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: "0 6px 16px rgba(0,0,0,.3)", zIndex: 2 }}>🎯</div>
        </div>
        {showConfetti && (
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
            {["🎉","🪙","✨","💰","🎊","⭐"].map((e, i) => (
              <span key={i} style={{ position: "absolute", left: `${10 + i * 15}%`, top: 0, fontSize: 22, animation: `bzConfetti ${1 + i * 0.2}s ease-in forwards` }}>{e}</span>
            ))}
          </div>
        )}
      </div>

      {winCoins !== null && (
        <div style={{ animation: "bzCoinPop .5s ease both", background: winCoins > 0 ? "#22c55e" : "#64748b", padding: "10px 16px", borderRadius: 12, fontWeight: 900, fontSize: 17, marginBottom: 10 }}>
          {winCoins > 0 ? `🎉 YOU WON +${winCoins} COINS! 🪙` : `😢 Better Luck Tomorrow! 0 Coins`}
        </div>
      )}

      <button
        onClick={handleSpin}
        disabled={spinning || alreadySpun}
        onMouseEnter={(e) => { if(!spinning && !alreadySpun) e.target.style.transform = "scale(1.06)"; }}
        onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; }}
        style={{
          background: alreadySpun ? "#94a3b8" : "linear-gradient(135deg,#fde047,#f97316)",
          color: alreadySpun ? "#fff" : "#7c2d12",
          border: "none", padding: "13px 34px", borderRadius: 999, fontWeight: 900, fontSize: 16,
          cursor: alreadySpun || spinning ? "not-allowed" : "pointer",
          animation: !alreadySpun && !spinning ? "bzGlow 1.8s infinite" : "none",
          transition: ".2s",
        }}
      >
        {alreadySpun ? "✅ Already Spun Today" : spinning ? "🌀 Spinning..." : "🎡 SPIN NOW"}
      </button>
      <div style={{ fontSize: 11, marginTop: 8, opacity: .8 }}>Daily 1 Free Spin • Redeem Min 800 Coins = ₹40 • Kal fir try karo</div>
    </div>
  );
}
