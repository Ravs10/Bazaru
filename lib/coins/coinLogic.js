// BAZARU COIN LOGIC
// lib/coins/coinLogic.js
// This file contains only logic functions.
// No UI code here.

import { COIN_CONFIG } from "./coinConfig";

// Spin Reward - Max 5, No Jackpot
// Returns 0, 1, 2 or 5 based on probability in coinConfig
export const getSpinReward = () => {
  const rand = Math.random() * 100;
  for (const row of COIN_CONFIG.SPIN_TABLE) {
    if (rand < row.upto) return row.reward;
  }
  return 0;
};

// Convert Coins to Rupees
// Example: 800 Coins = 40 Rs
export const coinsToRs = (coins) => {
  const safeCoins = Number(coins) || 0;
  return Math.floor(safeCoins * COIN_CONFIG.COIN_VALUE);
};

// Check if user can redeem
// Condition: Coins >= 800 AND Profile is complete
export const canRedeem = (coins, isProfileComplete) => {
  const safeCoins = Number(coins) || 0;
  return safeCoins >= COIN_CONFIG.REDEEM_COINS && isProfileComplete === true;
};

// How many more coins are needed for Redeem?
// Example: If user has 750 coins, returns 50
export const coinsLeftForRedeem = (coins) => {
  const safeCoins = Number(coins) || 0;
  return Math.max(0, COIN_CONFIG.REDEEM_COINS - safeCoins);
};

// Check if given date is today
// Used for Daily Claim / Spin - Only once per day
export const isToday = (dateStr) => {
  if (!dateStr) return false;
  try {
    return new Date(dateStr).toDateString() === new Date().toDateString();
  } catch {
    return false;
  }
};

// Check if daily limit is reached
// Used for Buy Now Click limit - Max 5 per day
export const isLimitReached = (todayCount, maxLimit) => {
  return Number(todayCount) >= Number(maxLimit);
};
