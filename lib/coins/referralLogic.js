// BAZARU REFERRAL LOGIC
// lib/coins/referralLogic.js
// This file contains only referral logic.
// No UI code here.

import { COIN_CONFIG } from "./coinConfig";

// Create Referral Code from email
// Example: ravi@gmail.com -> BAZARU-RAVI123
export const makeReferralCode = (email) => {
  const base = (email || "user").split("@")[0] || "user";
  const cleanName = base
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 6);
  const randomNum = Math.floor(100 + Math.random() * 900);
  const finalName = cleanName || "USER";
  return `BAZARU-${finalName}${randomNum}`;
};

// Create Referral Link from code
// Example: https://bazaru.in?ref=BAZARU-RAVI123
export const makeReferralLink = (code) => {
  if (!code) return "";
  if (typeof window === "undefined") return `?ref=${code}`;
  return `${window.location.origin}?ref=${code}`;
};

// Get Referral Coins by Level
// Level 1 = Direct Friend = 30 Coins
// Level 2 = Friend of Friend = 15 Coins
// Level 3 = Next Level = 5 Coins
// Referral coins are given only after new user completes:
// Signup + Login + Daily Claim
export const getReferralCoinsForLevel = (level) => {
  if (level === 1) return COIN_CONFIG.REFERRAL_COINS.L1;
  if (level === 2) return COIN_CONFIG.REFERRAL_COINS.L2;
  if (level === 3) return COIN_CONFIG.REFERRAL_COINS.L3;
  return 0;
};

// Check if referral is valid
// Same user cannot refer himself
// Empty code is invalid
export const isValidReferral = (userCode, referredCode) => {
  if (!userCode || !referredCode) return false;
  return userCode.trim() !== referredCode.trim();
};
