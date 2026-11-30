// BAZARU RULE BOOK POPUP
// lib/coins/RuleBook.jsx
// This component shows all coin rules to user.
// Props: open (true/false), onClose (function to close popup)

"use client";

import { COIN_CONFIG } from "./coinConfig";

export default function RuleBook({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: 420,
          maxHeight: "85vh",
          overflowY: "auto",
          borderRadius: 16,
          padding: 20,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>📜 Coin Rule Book</h2>
          <button
            onClick={onClose}
            style={{
              border: "none",
              background: "#eee",
              borderRadius: "50%",
              width: 30,
              height: 30,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            ✕
          </button>
        </div>

        <p style={{ fontSize: 13, color: "#666", marginTop: 6 }}>
          1 Coin = 5 Paisa. Coins are reward points, not money.
        </p>

        {/* Earn Coins */}
        <h3 style={{ fontSize: 16, marginBottom: 6 }}>🪙 How To Earn Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>Daily Login: +{COIN_CONFIG.DAILY_LOGIN_COINS} Coins</li>
          <li>Daily Claim: +{COIN_CONFIG.DAILY_CLAIM_COINS} Coins</li>
          <li>Buy Now Click: +{COIN_CONFIG.BUY_NOW_COINS} Coins (Max {COIN_CONFIG.MAX_BUY_NOW_PER_DAY} / Day)</li>
          <li>Spin Wheel: 0, 10, 20, 40, 60 or 100 Coins (Once Daily)</li>
          <li>{COIN_CONFIG.STREAK_DAYS} Days Streak: +{COIN_CONFIG.STREAK_BONUS} Coins Bonus</li>
        </ul>

        {/* Referral */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>👥 Referral Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>Level 1 - Direct Friend: +{COIN_CONFIG.REFERRAL_COINS.L1} Coins</li>
          <li>Level 2 - Friend of Friend: +{COIN_CONFIG.REFERRAL_COINS.L2} Coins</li>
          <li>Level 3 - Next Level: +{COIN_CONFIG.REFERRAL_COINS.L3} Coins</li>
        </ul>
        <p style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
          Referral coins are given only after new user completes Signup + Login + Daily Claim.
        </p>

        {/* Redeem */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>💰 Redeem Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>{COIN_CONFIG.REDEEM_COINS} Coins = ₹{COIN_CONFIG.REDEEM_RS} Cashback</li>
          <li>Profile must be complete (Mobile + UPI / Bank)</li>
          <li>Redeem request is checked by admin before payment</li>
        </ul>

        {/* Important */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>⚠️ Important Rules</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>One person - One account only</li>
          <li>Same Mobile / UPI on multiple accounts = No referral coins</li>
          <li>Fake accounts will be blocked and coins will be removed</li>
          <li>Coins cannot be sold or transferred</li>
        </ul>

        <button
          onClick={onClose}
          style={{
            marginTop: 20,
            width: "100%",
            padding: 12,
            border: "none",
            borderRadius: 10,
            background: "#000",
            color: "#fff",
            fontSize: 15,
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Got It
        </button>
      </div>
    </div>
  );
}
