// BAZARU COIN SYSTEM - LOCKED CONFIG
// lib/coins/coinConfig.js
// This file contains only rules.
// If coin rate changes in future, change only this file.

export const COIN_CONFIG = {
  // 1 Coin = 5 Paisa
  COIN_VALUE: 0.05,

  // REDEEM - We use Redeem, not Withdraw
  REDEEM_COINS: 800,
  REDEEM_RS: 40,

  // Daily Earn
  DAILY_LOGIN_COINS: 5,
  DAILY_CLAIM_COINS: 5,

  // Buy Now Click
  BUY_NOW_COINS: 2,
  MAX_BUY_NOW_PER_DAY: 5,

  // Referral - Level 1, Level 2, Level 3
  REFERRAL_COINS: { L1: 30, L2: 15, L3: 5 },

  // Streak - Bonus on completing 7 continuous days
  STREAK_BONUS: 20,
  STREAK_DAYS: 7,

  // Spin Probability - Out of 100
  // 40% = 0, 30% = 1, 20% = 2, 10% = 5
  SPIN_TABLE: [
    { upto: 40, reward: 0 },
    { upto: 70, reward: 1 },
    { upto: 90, reward: 2 },
    { upto: 100, reward: 5 },
  ],
};

// Future coin earning systems will be added here only
// Example: WATCH_AD_COINS, DAILY_QUIZ_COINS, etc.
