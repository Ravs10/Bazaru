// BAZARU SPIN WHEEL
// lib/coins/SpinWheel.jsx
// Daily Spin - Once per day
// Props: onWin (function) - Called with reward coins when spin completes
// Props: alreadySpun (true/false) - If true, button is disabled

"use client";

import { useState } from "react";
import { getSpinReward } from "./coinLogic";

export default function SpinWheel({ onWin, alreadySpun = false }) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (spinning || alreadySpun) return;

    setSpinning(true);
    setResult(null);

    // Calculate reward first
    const reward = getSpinReward();

    // Random rotation for animation - 5 full spins + random
    const newRotation = rotation + 1800 + Math.floor(Math.random() * 360);
    setRotation(newRotation);

    // Show result after animation
    setTimeout(() => {
      setResult(reward);
      setSpinning(false);
      if (onWin) onWin(reward);
    }, 2000);
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #FFF3C4, #FFE0B2)",
        border: "1px solid #FFD88A",
        borderRadius: 16,
        padding: 16,
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: 0, fontSize: 17 }}>🎡 Daily Spin</h3>
      <p style={{ fontSize: 13, color: "#666", margin: "6px 0 14px" }}>
        Spin once daily. Win 0, 1, 2 or 5 Coins.
      </p>

      {/* Wheel */}
      <div
        style={{
          width: 140,
          height: 140,
          margin: "0 auto 14px",
          borderRadius: "50%",
          background: "conic-gradient(#FFB300 0 25%, #fff 0 50%, #FF7043 0 75%, #81C784 0 100%)",
          border: "4px solid #fff",
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${rotation}deg)`,
          transition: spinning ? "transform 2s ease-out" : "none",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            background: "#fff",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            fontWeight: "bold",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          🪙
        </div>
      </div>

      {/* Result */}
      {result !== null && (
        <div
          style={{
            background: result > 0 ? "#E8F5E9" : "#F5F5F5",
            borderRadius: 10,
            padding: 10,
            marginBottom: 12,
            fontSize: 15,
            fontWeight: "bold",
          }}
        >
          {result > 0 ? `🎉 You Won +${result} Coins!` : `😅 Better Luck Tomorrow!`}
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleSpin}
        disabled={spinning || alreadySpun}
        style={{
          width: "100%",
          padding: 12,
          border: "none",
          borderRadius: 10,
          background: spinning || alreadySpun ? "#ccc" : "#000",
          color: "#fff",
          fontSize: 15,
          fontWeight: "bold",
          cursor: spinning || alreadySpun ? "not-allowed" : "pointer",
        }}
      >
        {alreadySpun ? "Already Spun Today ✓" : spinning ? "Spinning..." : "SPIN NOW"}
      </button>

      <p style={{ fontSize: 11, color: "#999", margin: "8px 0 0" }}>
        Max reward is 5 Coins. No jackpot.
      </p>
    </div>
  );
}
