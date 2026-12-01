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
          <h2 style={{ margin: 0, fontSize: 20 }}>Coin Rule Book</h2>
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
            X
          </button>
        </div>

        <p style={{ fontSize: 13, color: "#666", marginTop: 6 }}>
          1 Coin = 5 Paisa. Coins are reward points, not money.
        </p>

        {/* Earn Coins */}
        <h3 style={{ fontSize: 16, marginBottom: 6 }}>How To Earn Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>Daily Login: +{COIN_CONFIG.DAILY_LOGIN_COINS} Coins</li>
          <li>Daily Claim: +{COIN_CONFIG.DAILY_CLAIM_COINS} Coins</li>
          <li>Buy Now Click: +{COIN_CONFIG.BUY_NOW_COINS} Coins (Max {COIN_CONFIG.MAX_BUY_NOW_PER_DAY} / Day)</li>
          <li>Spin Wheel: 0, 5, 10, 20, 40, 60 or 100 Coins (Once Daily)</li>
          <li>Daily Quiz: +10 Coins (First Attempt Of The Day Only, 7+ Correct)</li>
          <li>{COIN_CONFIG.STREAK_DAYS} Days Streak: +{COIN_CONFIG.STREAK_BONUS} Coins Bonus</li>
        </ul>

        {/* DAILY QUIZ RULE - NEW */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>Daily Quiz Rules</h3>
        <div style={{ background: "#eff6ff", border: "1px solid #93c5fd", borderRadius: 12, padding: 12 }}>
          <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
            <li>Total Questions: 10 Daily. New Questions Every Day.</li>
            <li>Total Time: 10 Minutes. You Can Pause And Resume The Timer.</li>
            <li>Language: You Can Choose English Or Hindi Before Starting. Quiz Will Come In Selected Language.</li>
            <li>You Can Go To Previous / Next Question And Change Your Answer Any Time Before Finish.</li>
            <li>Login Is Required To Play And Earn Coins.</li>
          </ul>

          <div style={{ background: "#fff", border: "1px solid #86efac", borderRadius: 10, padding: 10, marginTop: 10 }}>
            <b style={{ fontSize: 13 }}>Case 1 - First Attempt Of The Day (Coin Attempt)</b>
            <p style={{ fontSize: 13, margin: "6px 0 0", lineHeight: 1.6, color: "#444" }}>
              If You Get <b style={{ color: "#16a34a" }}>7 Or More Correct (70%+)</b>, You Will Get <b style={{ color: "#16a34a" }}>+10 Coins</b>.
              <br />
              If You Get 6 Or Less Correct, You Will Get <b>0 Coins</b>. No Coins Will Be Deducted.
              <br />
              Coins Will Be Automatically Added To Your Total Coins And Coin History.
            </p>
          </div>

          <div style={{ background: "#fff", border: "1px solid #fde047", borderRadius: 10, padding: 10, marginTop: 10 }}>
            <b style={{ fontSize: 13 }}>Case 2 - Practice Mode (2nd Attempt Onwards, Same Day)</b>
            <p style={{ fontSize: 13, margin: "6px 0 0", lineHeight: 1.6, color: "#444" }}>
              You Can Play The Quiz <b>Unlimited Times In 24 Hours</b>, But After The First Attempt, It Will Be <b>Practice Mode</b>.
              <br />
              In Practice Mode, Even If You Get 10 / 10 Correct, You Will Get <b style={{ color: "#dc2626" }}>0 Coins</b>.
              <br />
              Your Next Coin Chance Will Be Available Again Tomorrow.
            </p>
          </div>

          <p style={{ fontSize: 12, color: "#666", margin: "10px 0 0", lineHeight: 1.6 }}>
            Example: You Play At 10 AM And Get 8 / 10 - You Get +10 Coins. You Play Again At 5 PM And Get 10 / 10 - You Get 0 Coins Because It Is Practice Mode.
          </p>
        </div>

        {/* OPINION POLL RULE - UPDATED */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>Opinion Poll Rules</h3>
        <div style={{ background: "#fefce8", border: "1px solid #fde047", borderRadius: 12, padding: 12 }}>
          <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
            <li>Vote On A Live Poll — Voting Is Free, No Coins Are Needed To Vote.</li>
            <li>You Can Vote Only Once On One Poll. Vote Cannot Be Changed After Voting.</li>
            <li>Coins Are Given Only When The Poll Ends And The Result Is Declared.</li>
            <li>After Result, Coins Will Be Automatically Added Or Deducted In Your Total Coins And Coin History.</li>
          </ul>

          <div style={{ background: "#fff", border: "1px solid #fde047", borderRadius: 10, padding: 10, marginTop: 10 }}>
            <b style={{ fontSize: 13 }}>Case 1 — Penalty Option Is OFF (Default)</b>
            <p style={{ fontSize: 13, margin: "6px 0 0", lineHeight: 1.6, color: "#444" }}>
              All Users Who Voted On The Poll Will Get <b style={{ color: "#16a34a" }}>+10 Coins</b>, No Matter Which Option They Voted For.
            </p>
          </div>

          <div style={{ background: "#fff", border: "1px solid #fca5a5", borderRadius: 10, padding: 10, marginTop: 10 }}>
            <b style={{ fontSize: 13 }}>Case 2 — Penalty Option Is ON (Admin Enabled “Deduct Coins On Minority”)</b>
            <p style={{ fontSize: 13, margin: "6px 0 0", lineHeight: 1.6, color: "#444" }}>
              Only Users Who Voted For The <b>Maximum Votes Option (Winning Option)</b> Will Get <b style={{ color: "#16a34a" }}>+10 Coins</b>.
              <br />
              Users Who Voted For Other Options Will Get A <b style={{ color: "#dc2626" }}>-5 Coins Penalty</b>, Which Will Be Deducted From Their Total Coins.
            </p>
          </div>

          <p style={{ fontSize: 12, color: "#666", margin: "10px 0 0", lineHeight: 1.6 }}>
            Example: If Adidas Gets Maximum Votes, Adidas Voters Get +10 Coins. Nike And Puma Voters Will Lose -5 Coins If Penalty Is ON. If Penalty Is OFF, All Voters Get +10 Coins.
          </p>
        </div>

        {/* Referral */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>Referral Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>Level 1 - Direct Friend: +{COIN_CONFIG.REFERRAL_COINS.L1} Coins</li>
          <li>Level 2 - Friend of Friend: +{COIN_CONFIG.REFERRAL_COINS.L2} Coins</li>
          <li>Level 3 - Next Level: +{COIN_CONFIG.REFERRAL_COINS.L3} Coins</li>
        </ul>
        <p style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
          Referral coins are given only after new user completes Signup + Login + Daily Claim.
        </p>

        {/* Redeem */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>Redeem Coins</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>{COIN_CONFIG.REDEEM_COINS} Coins = ₹{COIN_CONFIG.REDEEM_RS} Cashback</li>
          <li>Profile must be complete (Mobile + UPI / Bank)</li>
          <li>Redeem request is checked by admin before payment</li>
        </ul>

        {/* Important */}
        <h3 style={{ fontSize: 16, marginBottom: 6, marginTop: 16 }}>Important Rules</h3>
        <ul style={{ fontSize: 14, lineHeight: 1.8, paddingLeft: 18, margin: 0 }}>
          <li>One person - One account only</li>
          <li>Same Mobile / UPI on multiple accounts = No referral coins</li>
          <li>Fake accounts will be blocked and coins will be removed</li>
          <li>Coins cannot be sold or transferred</li>
          <li>Voting With Fake / Multiple Accounts In A Poll Will Remove Coins And Block The Account</li>
          <li>Quiz Coins Are Given Only Once Per Day. Practice Attempts Do Not Give Coins.</li>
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
