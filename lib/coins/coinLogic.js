// BAZARU COIN LOGIC - FULL EXECUTION
import { COIN_CONFIG } from "./coinConfig";
import { supabase } from "../../Supabase";

// ... Tera purana code - getSpinReward, coinsToRs, canRedeem, coinsLeftForRedeem, isToday, isLimitReached - waisa hi rehne do ...

// 👇 NAYA - 1. DAILY LOGIN - 5 COINS
export const giveDailyLoginCoins = async (userId) => {
  if (!userId) return { given: false, reason: "no-user" };
  const today = new Date().toISOString().slice(0, 10);

  const { data: profile } = await supabase
    .from("profiles")
    .select("coins, last_login_date")
    .eq("id", userId)
    .single();

  // Agar aaj already mil gaya to dobara mat do - Duplicate Roko
  if (profile?.last_login_date === today) {
    return { given: false, reason: "already-given" };
  }

  const newCoins = (Number(profile?.coins) || 0) + COIN_CONFIG.DAILY_LOGIN_COINS;

  await supabase.from("profiles").update({ coins: newCoins, last_login_date: today }).eq("id", userId);
  await supabase.from("coin_transactions").insert({ user_id: userId, coins: COIN_CONFIG.DAILY_LOGIN_COINS, type: "daily_login" });

  return { given: true, coins: COIN_CONFIG.DAILY_LOGIN_COINS, total: newCoins };
};

// 👇 NAYA - 2. BUY NOW CLICK - 2 COINS, MAX 5 PER DAY
export const giveBuyNowCoins = async (userId) => {
  if (!userId) return { given: false, reason: "login-required" };
  const today = new Date().toISOString().slice(0, 10);

  const { data: profile } = await supabase
    .from("profiles")
    .select("coins, buy_now_date, buy_now_count_today")
    .eq("id", userId)
    .single();

  // Naya din hai to count 0 se start karo
  const todayCount = profile?.buy_now_date === today ? (Number(profile?.buy_now_count_today) || 0) : 0;

  // 5 Click Limit Check
  if (todayCount >= COIN_CONFIG.MAX_BUY_NOW_PER_DAY) {
    return { given: false, reason: "limit-reached" };
  }

  const newCoins = (Number(profile?.coins) || 0) + COIN_CONFIG.BUY_NOW_COINS;

  await supabase.from("profiles").update({ coins: newCoins, buy_now_date: today, buy_now_count_today: todayCount + 1 }).eq("id", userId);
  await supabase.from("coin_transactions").insert({ user_id: userId, coins: COIN_CONFIG.BUY_NOW_COINS, type: "buy_now_click" });

  return { given: true, coins: COIN_CONFIG.BUY_NOW_COINS, total: newCoins, count: todayCount + 1 };
};
