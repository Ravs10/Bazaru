"use client";
import { useState, useEffect } from "react";
import { supabase } from "../supabase";

const BAR_COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899"];

export default function OpinionPoll({ user, isAdmin }) {
  const [polls, setPolls] = useState([]);
  const [myVotes, setMyVotes] = useState({});
  const [voteCounts, setVoteCounts] = useState({});
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ question: "", options: ["", "", "", ""], reward_coins: 10, penalty_coins: 5, enable_penalty: false, days: 3 });

  const load = async () => {
    const { data } = await supabase.from("polls").select("*").order("created_at", { ascending: false }).limit(20);
    if (data) {
      setPolls(data);
      const countsMap = {};
      for (const p of data) {
        const { data: votes } = await supabase.from("poll_votes").select("option_index").eq("poll_id", p.id);
        const arr = new Array(p.options.length).fill(0);
        (votes || []).forEach(v => { if (arr[v.option_index] !== undefined) arr[v.option_index]++; });
        countsMap[p.id] = arr;
      }
      setVoteCounts(countsMap);
    }
    if (user) {
      const { data: votes } = await supabase.from("poll_votes").select("*").eq("user_id", user.id);
      const m = {}; (votes || []).forEach(v => m[v.poll_id] = v.option_index);
      setMyVotes(m);
    }
  };
  useEffect(() => { load(); }, [user]);
  useEffect(() => { const t = setInterval(load, 5000); return () => clearInterval(t); }, [user]);

  const createPoll = async () => {
    const opts = form.options.map(o => o.trim()).filter(Boolean);
    if (!form.question.trim()) return alert("Question likhiye");
    if (opts.length < 2) return alert("Kam se kam 2 Options chahiye");
    const ends_at = new Date(Date.now() + Number(form.days) * 24 * 60 * 60 * 1000).toISOString();
    const { error } = await supabase.from("polls").insert([{ question: form.question, options: opts, reward_coins: Number(form.reward_coins), penalty_coins: Number(form.penalty_coins), enable_penalty: form.enable_penalty, ends_at, status: "live", created_by: user.email }]);
    if (error) return alert(error.message);
    setShowCreate(false); setForm({ question: "", options: ["", "", "", ""], reward_coins: 10, penalty_coins: 5, enable_penalty: false, days: 3 });
    load(); alert("Poll Live ho gaya!");
  };

  const vote = async (poll, idx) => {
    if (!user) return alert("Vote ke liye Login karo");
    if (myVotes[poll.id] !== undefined) return alert("Aap vote kar chuke ho");
    const { error } = await supabase.from("poll_votes").insert([{ poll_id: poll.id, user_id: user.id, email: user.email, option_index: idx }]);
    if (error) return alert("Already voted");
    setMyVotes({ ...myVotes, [poll.id]: idx });
    setVoteCounts(prev => { const arr = [...(prev[poll.id] || new Array(poll.options.length).fill(0))]; arr[idx]++; return { ...prev, [poll.id]: arr }; });
    alert("✅ Vote ho gaya! Result ke baad coin milega");
  };

  // 🔥 FINAL RESULT + COIN LOGIC - Ab isi file me hai, alag file nahi chahiye
  const finalizePoll = async (poll) => {
    if (!isAdmin) return alert("Only Admin");
    const { data: votes } = await supabase.from("poll_votes").select("*").eq("poll_id", poll.id);
    if (!votes || votes.length === 0) return alert("Koi vote nahi aaya");
    const counts = new Array(poll.options.length).fill(0);
    votes.forEach(v => counts[v.option_index]++);
    const maxVotes = Math.max(...counts);
    const minVotes = Math.min(...counts);
    const maxIdx = counts.indexOf(maxVotes);
    const minIdx = counts.indexOf(minVotes);

    for (const v of votes) {
      const { data: prof } = await supabase.from("profiles").select("coins").eq("id", v.user_id).single();
      const cur = prof?.coins || 0;
      if (v.option_index === maxIdx) {
        // Winner - Total me +Coin + History me entry
        const nt = cur + poll.reward_coins;
        await supabase.from("profiles").update({ coins: nt }).eq("id", v.user_id);
        await supabase.from("coin_history").insert([{ user_id: v.user_id, email: v.email, type: "poll_win", coins_change: poll.reward_coins, amount: 0, note: `Poll Win: ${poll.question} - +${poll.reward_coins}` }]);
      } else if (poll.enable_penalty && v.option_index === minIdx) {
        // Loser - Total se -Coin + History me entry
        const deduct = Math.min(poll.penalty_coins, cur);
        const nt = cur - deduct;
        await supabase.from("profiles").update({ coins: nt }).eq("id", v.user_id);
        await supabase.from("coin_history").insert([{ user_id: v.user_id, email: v.email, type: "poll_penalty", coins_change: -deduct, amount: 0, note: `Poll Penalty: ${poll.question} - -${deduct} (Min vote)` }]);
      }
    }
    await supabase.from("polls").update({ status: "finished" }).eq("id", poll.id);
    load();
    alert(`🏆 Result Out! Winner: ${poll.options[maxIdx]} (${maxVotes} votes)\nWinner ko +${poll.reward_coins} Coins, ${poll.enable_penalty ? `Loser ko -${poll.penalty_coins} Coins` : "No Penalty"}`);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <b style={{ fontSize: 17 }}>📊 Opinion Poll - Vote & Earn</b>
        {isAdmin && <button onClick={() => setShowCreate(!showCreate)} style={{ background: "#7c3aed", color: "#fff", padding: "8px 14px", borderRadius: 10, fontWeight: 800, fontSize: 13 }}>+ New Poll</button>}
      </div>
      {isAdmin && showCreate && (
        <div style={{ background: "#fff", padding: 14, borderRadius: 14, border: "1px solid #e8ecf3", marginBottom: 12 }}>
          <input value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} placeholder="Question: Best Phone konsa hai?" style={{ width: "100%", padding: 11, borderRadius: 10, border: "1.5px solid #e2e8f0", marginBottom: 8 }} />
          {form.options.map((o, i) => (
            <input key={i} value={o} onChange={(e) => { const n = [...form.options]; n[i] = e.target.value; setForm({ ...form, options: n }); }} placeholder={`Option ${i + 1}`} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1.5px solid #e2e8f0", marginBottom: 6 }} />
          ))}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 12, fontWeight: 700 }}>
            <label>Win: <input type="number" value={form.reward_coins} onChange={(e) => setForm({ ...form, reward_coins: e.target.value })} style={{ width: 60, padding: 6, borderRadius: 8, border: "1px solid #ddd" }} /></label>
            <label>Penalty: <input type="number" value={form.penalty_coins} onChange={(e) => setForm({ ...form, penalty_coins: e.target.value })} style={{ width: 60, padding: 6, borderRadius: 8, border: "1px solid #ddd" }} /></label>
            <label>Days: <input type="number" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} style={{ width: 60, padding: 6, borderRadius: 8, border: "1px solid #ddd" }} /></label>
            <label><input type="checkbox" checked={form.enable_penalty} onChange={(e) => setForm({ ...form, enable_penalty: e.target.checked })} /> Min pe Coin Kato?</label>
          </div>
          <button onClick={createPoll} style={{ marginTop: 10, background: "#22c55e", color: "#fff", padding: "10px 18px", borderRadius: 10, fontWeight: 800, width: "100%" }}>🚀 Publish Poll</button>
        </div>
      )}
      {polls.map((p) => {
        const counts = voteCounts[p.id] || new Array(p.options.length).fill(0);
        const total = counts.reduce((a, b) => a + b, 0);
        const isEnded = p.status === "finished" || new Date(p.ends_at) < new Date();
        const voted = myVotes[p.id];
        const maxC = total > 0 ? Math.max(...counts) : 0;
        return (
          <div key={p.id} style={{ background: "#fff", padding: 14, borderRadius: 14, border: "1px solid #e8ecf3", marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ fontSize: 14 }}>{p.question}</b><span style={{ fontSize: 11, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: p.status === "finished" ? "#fee2e2" : "#dcfce7" }}>{p.status === "finished" ? "🏁 Finished" : `⏰ ${new Date(p.ends_at).toLocaleDateString("en-IN")}`}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", margin: "6px 0 10px", fontWeight: 700 }}><span>🗳️ Total: <b style={{ color: "#0f172a" }}>{total}</b> • 🔴 LIVE</span><span>🏆 +{p.reward_coins} {p.enable_penalty ? `| ⚠️ -${p.penalty_coins}` : ""}</span></div>
            {p.options.map((opt, i) => {
              const c = counts[i] || 0; const pct = total > 0 ? Math.round((c / total) * 100) : 0;
              return (
                <button key={i} onClick={() => vote(p, i)} disabled={voted !== undefined || isEnded} style={{ display: "block", width: "100%", textAlign: "left", padding: 0, borderRadius: 12, marginBottom: 8, border: voted === i ? "2px solid #22c55e" : "1.5px solid #e2e8f0", background: "#fff", overflow: "hidden", position: "relative" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: `${pct}%`, background: BAR_COLORS[i % 4], opacity: 0.18, transition: "width 0.6s" }} />
                  <div style={{ position: "relative", padding: "11px 12px", display: "flex", justifyContent: "space-between" }}><span style={{ fontWeight: 700, fontSize: 13 }}>{c === maxC && c > 0 ? "👑 " : ""}{opt} {voted === i ? " ✅" : ""}</span><span style={{ fontSize: 12, fontWeight: 800 }}>{pct}% • {c} votes</span></div>
                  <div style={{ position: "relative", height: 4, background: "#f1f5f9" }}><div style={{ height: "100%", width: `${pct}%`, background: BAR_COLORS[i % 4], transition: "width 0.6s" }} /></div>
                </button>
              );
            })}
            {isAdmin && <div style={{ display: "flex", gap: 8, marginTop: 8 }}>{p.status !== "finished" && <button onClick={() => finalizePoll(p)} style={{ flex: 1, background: "#f59e0b", color: "#fff", padding: 9, borderRadius: 9, fontWeight: 800, fontSize: 12 }}>🏁 Final Result & Give Coins</button>}<button onClick={async () => { if (confirm("Delete?")) { await supabase.from("polls").delete().eq("id", p.id); load(); } }} style={{ background: "#fee2e2", color: "#991b1b", padding: "9px 14px", borderRadius: 9, fontWeight: 800, fontSize: 12 }}>🗑️ Delete</button></div>}
          </div>
        );
      })}
    </div>
  );
}
