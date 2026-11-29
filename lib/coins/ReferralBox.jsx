// BAZARU REFERRAL BOX
// lib/coins/ReferralBox.jsx
// This component shows user referral code, link and rewards.
// Props: userEmail (string)

"use client";

import { useState, useMemo } from "react";
import { COIN_CONFIG } from "./coinConfig";
import { makeReferralCode, makeReferralLink } from "./referralLogic";

export default function ReferralBox({ userEmail }) {
  const [copied, setCopied] = useState(false);

  // Generate code once per email
  const code = useMemo(() => makeReferralCode(userEmail), [userEmail]);
  const link = useMemo(() => makeReferralLink(code), [code]);

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard failed - user can copy manually
      alert(text);
    }
  };

  return (
    <div
      style={{
        background: "#FFF7E6",
        border: "1px solid #FFD88A",
        borderRadius: 16,
        padding: 16,
      }}
    >
      {/* Header */}
      <h3 style={{ margin: 0, fontSize: 17 }}>👥 Invite Friends & Earn</h3>
      <p style={{ fontSize: 13, color: "#666", margin: "6px 0 12px" }}>
        Share your link. Earn when your friend completes Signup + Login + Daily Claim.
      </p>

      {/* Rewards Row */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#888" }}>Level 1</div>
          <div style={{ fontWeight: "bold", fontSize: 15 }}>+{COIN_CONFIG.REFERRAL_COINS.L1} 🪙</div>
        </div>
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#888" }}>Level 2</div>
          <div style={{ fontWeight: "bold", fontSize: 15 }}>+{COIN_CONFIG.REFERRAL_COINS.L2} 🪙</div>
        </div>
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
          <div style={{ fontSize: 11, color: "#888" }}>Level 3</div>
          <div style={{ fontWeight: "bold", fontSize: 15 }}>+{COIN_CONFIG.REFERRAL_COINS.L3} 🪙</div>
        </div>
      </div>

      {/* Code */}
      <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>Your Referral Code</div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#fff",
          border: "1px dashed #FFB300",
          borderRadius: 10,
          padding: "10px 12px",
          marginBottom: 10,
        }}
      >
        <b style={{ fontSize: 15, letterSpacing: 0.5 }}>{code}</b>
        <button
          onClick={() => copyText(code)}
          style={{
            border: "none",
            background: "#000",
            color: "#fff",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          Copy
        </button>
      </div>

      {/* Link */}
      <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>Your Referral Link</div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "#fff",
          border: "1px solid #eee",
          borderRadius: 10,
          padding: "10px 12px",
        }}
      >
        <span style={{ fontSize: 12, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {link}
        </span>
        <button
          onClick={() => copyText(link)}
          style={{
            border: "none",
            background: "#FFB300",
            color: "#000",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: "bold",
            flexShrink: 0,
          }}
        >
          {copied ? "Copied ✓" : "Copy Link"}
        </button>
      </div>

      {/* Note */}
      <p style={{ fontSize: 11, color: "#999", margin: "10px 0 0" }}>
        Same Mobile / UPI on multiple accounts will not get referral coins.
      </p>
    </div>
  );
}
