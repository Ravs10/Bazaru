"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import OpinionPoll from "../../lib/coins/OpinionPoll";

export default function PollsPage() {
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const [pollHistory, setPollHistory] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [liveUnvoted, setLiveUnvoted] = useState([]);
  const [totalLive, setTotalLive] = useState(0);
  const [hoverBack, setHoverBack] = useState(false);
  const [hoverBanner, setHoverBanner] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data?.user) {
        const { data: prof } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
        setUser({ id: data.user.id, email: data.user.email, ...prof });
        setCoins(prof?.coins || 0);
        setIsAdmin(prof?.is_admin === true || data.user.email === "run4ravish@gmail.com");
        const { data: hist } = await supabase.from("coin_history").select("*").eq("user_id", data.user.id).in("type", ["poll_win", "poll_penalty"]).order("created_at", { ascending: false }).limit(50);
        setPollHistory(hist || []);

        const { data: livePolls } = await supabase.from("polls").select("*").eq("status", "live").order("created_at", { ascending: false });
        const { data: myVotes } = await supabase.from("poll_votes").select("poll_id").eq("user_id", data.user.id);
        const votedIds = new Set((myVotes || []).map(v => v.poll_id));
        const unvoted = (livePolls || []).filter(p => !votedIds.has(p.id));
        setTotalLive((livePolls || []).length);
        setLiveUnvoted(unvoted);
      } else {
        const { data: livePolls } = await supabase.from("polls").select("*").eq("status", "live");
        setTotalLive((livePolls || []).length);
        setLiveUnvoted(livePolls || []);
      }
    });
  }, []);

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: 16, background: "#f1f3f6", minHeight: "100vh" }}>
      <style>{`
        @keyframes pulseDot { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239,68,68,0.6); } 70% { transform: scale(1.15); box-shadow: 0 0 0 8px rgba(239,68,68,0); } 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239,68,68,0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .poll-banner { animation: slideDown 0.5s ease both; }
        .poll-badge { animation: pulseDot 1.5s infinite; }
        .poll-fade { animation: fadeIn 0.6s ease both; }
        .poll-history-row { transition: all 0.25s ease; }
        .poll-history-row:hover { background: #f8fafc; transform: translateX(4px); padding-left: 6px; border-radius: 8px; }
      `}</style>

      <button onClick={() => window.location.href = "/"} onMouseEnter={() => setHoverBack(true)} onMouseLeave={() => setHoverBack(false)} style={{ background: hoverBack ? "#0f172a" : "#fff", color: hoverBack ? "#fff" : "#0f172a", border: "1px solid #e2e8f0", padding: "8px 14px", borderRadius: 10, fontWeight: 800, marginBottom: 12, cursor: "pointer", transition: "all 0.25s ease", transform: hoverBack ? "translateX(-3px) scale(1.02)" : "scale(1)" }}>← Back to Home</button>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h1 style={{ fontSize: 22, fontWeight: 900, display: "flex", alignItems: "center", gap: 8 }}>
          📊 Opinion Polls
          {liveUnvoted.length > 0 && (<span className="poll-badge" style={{ background: "#ef4444", color: "#fff", fontSize: 12, fontWeight: 900, minWidth: 24, height: 24, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 7px" }}>{liveUnvoted.length}</span>)}
        </h1>
        <span style={{ background: "#fde047", padding: "6px 12px", borderRadius: 999, fontWeight: 800, fontSize: 13 }}>🪙 {coins} Coins</span>
      </div>

      {liveUnvoted.length > 0 ? (
        <div className="poll-banner" onMouseEnter={() => setHoverBanner(true)} onMouseLeave={() => setHoverBanner(false)} style={{ background: hoverBanner ? "linear-gradient(135deg,#fde68a,#fbbf24)" : "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1.5px solid #f59e0b", borderRadius: 14, padding: "12px 14px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transform: hoverBanner ? "scale(1.015) translateY(-2px)" : "scale(1)", boxShadow: hoverBanner ? "0 8px 20px rgba(245,158,11,0.35)" : "0 2px 8px rgba(245,158,11,0.15)", transition: "all 0.3s ease" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 900, color: "#92400e" }}>🔔 {liveUnvoted.length} New {liveUnvoted.length > 1 ? "Polls Are" : "Poll Is"} Live — Your Vote Is Pending!</div>
            <div style={{ fontSize: 12, color: "#78350f", marginTop: 2, fontWeight: 600 }}>📊 {liveUnvoted[0]?.question}{liveUnvoted.length > 1 ? ` + ${liveUnvoted.length - 1} More Poll${liveUnvoted.length - 1 > 1 ? "s" : ""}` : ""}</div>
            <div style={{ fontSize: 11, color: "#92400e", marginTop: 2 }}>Total Live: {totalLive} • You Voted: {totalLive - liveUnvoted.length} • Remaining: {liveUnvoted.length}</div>
          </div>
          <span className="poll-badge" style={{ background: "#ef4444", color: "#fff", fontSize: 11, fontWeight: 900, padding: "4px 10px", borderRadius: 999, whiteSpace: "nowrap", marginLeft: 8 }}>🔴 {liveUnvoted.length} LIVE</span>
        </div>
      ) : totalLive > 0 ? (
        <div className="poll-banner" style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: 12, padding: "10px 12px", marginBottom: 12, fontSize: 13, fontWeight: 700, color: "#166534" }}>✅ You Have Voted On All Polls! A New Poll Will Appear Here When It Goes Live.</div>
      ) : null}

      {isAdmin && <div className="poll-fade" style={{ background: "#ede9fe", color: "#5b21b6", padding: "8px 12px", borderRadius: 10, fontSize: 12, fontWeight: 800, marginBottom: 12 }}>👑 Admin Mode ON — You Can Create, Finalize And Delete Polls</div>}

      <div className="poll-fade"><OpinionPoll user={user} isAdmin={isAdmin} /></div>

      <div style={{ background: "#fff", borderRadius: 14, padding: 14, marginTop: 16, border: "1px solid #e8ecf3" }}>
        <b style={{ fontSize: 15 }}>📜 Poll Result History</b>
        <div style={{ fontSize: 12, color: "#64748b", margin: "4px 0 10px" }}>Poll Coins Are Automatically Added Or Deducted From Your Total Balance And History</div>
        {pollHistory.length === 0 ? <div style={{ textAlign: "center", color: "#94a3b8", padding: 14, fontSize: 13 }}>No Poll Result Has Arrived Yet</div>
        : pollHistory.map((h) => (
          <div key={h.id} className="poll-history-row" style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div><div style={{ fontSize: 13, fontWeight: 700 }}>{h.note}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{new Date(h.created_at).toLocaleString("en-IN")}</div></div>
            <b style={{ color: h.coins_change > 0 ? "#16a34a" : "#dc2626" }}>{h.coins_change > 0 ? `+${h.coins_change}` : h.coins_change} 🪙</b>
          </div>
        ))}
      </div>
    </div>
  );
}
