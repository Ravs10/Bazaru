// BAZARU COIN LOGIC - DEBUG VERSION
import { COIN_CONFIG } from "./coinConfig";
import { supabase } from "../../Supabase";

export const giveDailyLoginCoins = async (userId) => {
  console.log("🔍 LOGIN COIN TRY:", userId);
  if (!userId) { console.log("❌ No User - Login nahi hai"); return { given: false }; }
  const today = new Date().toISOString().slice(0, 10);

  let { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
  
  // Agar profile hi nahi hai to banao
  if (!profile) {
    console.log("⚠️ Profile nahi mili, bana raha hu");
    const { data } = await supabase.from("profiles").insert({ id: userId, coins: 0, last_login_date: null }).select().single();
    profile = data;
  }

  if (profile?.last_login_date === today) { console.log("❌ Aaj ka coin already mil gaya"); return { given: false }; }

  const newCoins = (Number(profile?.coins) || 0) + 5;
  const { error } = await supabase.from("profiles").update({ coins: newCoins, last_login_date: today }).eq("id", userId);
  if (error) { console.log("❌ SUPABASE ERROR:", error.message); return { given: false, error }; }

  console.log("✅ LOGIN COIN MIL GAYA:", newCoins);
  return { given: true, coins: 5, total: newCoins };
};

export const giveBuyNowCoins = async (userId) => {
  console.log("🔍 BUY NOW COIN TRY:", userId);
  if (!userId) { console.log("❌ Login karo pehle"); alert("Coin ke liye pehle Login karo"); return { given: false }; }
  const today = new Date().toISOString().slice(0, 10);

  let { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
  if (!profile) {
    const { data } = await supabase.from("profiles").insert({ id: userId, coins: 0 }).select().single();
    profile = data;
  }

  const todayCount = profile?.buy_now_date === today ? (Number(profile?.buy_now_count_today) || 0) : 0;
  if (todayCount >= 5) { console.log("❌ Aaj 5 limit khatam"); return { given: false, reason: "limit-reached" }; }

  const newCoins = (Number(profile?.coins) || 0) + 2;
  const { error } = await supabase.from("profiles").update({ coins: newCoins, buy_now_date: today, buy_now_count_today: todayCount + 1 }).eq("id", userId);
  if (error) { console.log("❌ SUPABASE ERROR:", error.message); return { given: false, error }; }

  console.log("✅ BUY NOW COIN MIL GAYA:", newCoins);
  return { given: true, coins: 2, total: newCoins, count: todayCount + 1 };
};
