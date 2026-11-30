"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import OpinionPoll from "../../lib/coins/OpinionPoll";

export default function PollsPage() {
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const [pollHistory, setPollHistory] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data?.user) {
        const { data: prof } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
        setUser({ id: data.user.id, email: data.user.email, ...prof });
        setCoins(prof?.coins || 0);
        setIsAdmin(prof?.is_admin === true || data.user.email === "run4ravish@gmail.com");
        const { data: hist } = await supabase.from("coin_history").select("*").eq("user_id", data.user.id).in("type", ["poll_win", "poll_penalty"]).order("created_at", { ascending: false }).limit(50);
        setPollHistory(hist || []);
      }
    });
  }, []);

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: 16, background: "#f1f3f6", minHeight: "100vh" }}>
      <button onClick={() => window.location.href = "/"} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "8px 14px", borderRadius: 10, fontWeight: 800, marginBottom: 12 }}>← Back to Home</button>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h1 style={{ fontSize: 22, fontWeight: 900 }}>📊 Opinion Polls</h1>
        <span style={{ background: "#fde047", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>🪙 {coins} Coins</span>
      </div>
      <OpinionPoll user={user} isAdmin={isAdmin} />
      <div style={{ background: "#fff", borderRadius: 14, padding: 14, marginTop: 16, border: "1px solid #e8ecf3" }}>
        <b style={{ fontSize: 15 }}>📜 Poll Result History</b>
        <div style={{ fontSize: 12, color: "#64748b", margin: "4px 0 10px" }}>Poll ka coin Total + History me auto add / deduct hota hai</div>
        {pollHistory.length === 0 ? <div style={{ textAlign: "center", color: "#94a3b8", padding: 14, fontSize: 13 }}>Abhi koi Poll Result nahi aaya</div>
        : pollHistory.map((h) => (
          <div key={h.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div><div style={{ fontSize: 13, fontWeight: 700 }}>{h.note}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{new Date(h.created_at).toLocaleString("en-IN")}</div></div>
            <b style={{ color: h.coins_change > 0 ? "#16a34a" : "#dc2626" }}>{h.coins_change > 0 ? `+${h.coins_change}` : h.coins_change} 🪙</b>
          </div>
        ))}
      </div>
    </div>
  );
}
