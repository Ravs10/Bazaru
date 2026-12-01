"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "../../lib/supabase";

// ===== SOUND ENGINE =====
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if (type === "correct") {
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1320, ctx.currentTime + 0.1);
      osc.type = "sine"; gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start(); osc.stop(ctx.currentTime + 0.4);
    } else if (type === "wrong") {
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.type = "sawtooth"; gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start(); osc.stop(ctx.currentTime + 0.3);
    } else if (type === "click") {
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.type = "sine"; gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start(); osc.stop(ctx.currentTime + 0.1);
    } else if (type === "win") {
      [523, 659, 784, 1046].forEach((f, i) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(f, ctx.currentTime + i * 0.15);
        o.type = "sine"; g.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
        g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.4);
        o.start(ctx.currentTime + i * 0.15); o.stop(ctx.currentTime + i * 0.15 + 0.4);
      });
    }
  } catch {}
};

// ===== FIX: HTML Entity Decode =====
const decode = (str) => {
  if (!str) return "";
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
};

// ===== Hindi Translate =====
const translateToHindi = async (text) => {
  try {
    if (!text) return text;
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hi`);
    const data = await res.json();
    return data?.responseData?.translatedText || text;
  } catch { return text; }
};

export default function QuizPage() {
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [alreadyPlayed, setAlreadyPlayed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [translating, setTranslating] = useState(false);
  const [lang, setLang] = useState("en");
  const [result, setResult] = useState(null);
  const [flyingCoins, setFlyingCoins] = useState([]);
  const [shake, setShake] = useState(false);
  const [showCorrect, setShowCorrect] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      const { data: { user: u } } = await supabase.auth.getUser();
      setUser(u);
      if (u) {
        const today = new Date().toISOString().split("T")[0];
        const { data } = await supabase.from("quiz_answers").select("*").eq("user_id", u.id).eq("quiz_id", `quiz-${today}`).limit(1);
        if (data?.length > 0) setAlreadyPlayed(true);
      }
      const savedLang = localStorage.getItem("bazaro-quiz-lang");
      if (savedLang) setLang(savedLang);
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    if (!started || finished || paused) return;
    if (timeLeft <= 0) { finishQuiz(); return; }
    timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [started, timeLeft, paused, finished]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const startQuiz = async (selectedLang) => {
    if (!user) return alert(selectedLang === "hi" ? "Khelne Ke Liye Pehle Login Karo" : "Login First To Play & Earn Coins");
    playSound("click");
    setLang(selectedLang);
    localStorage.setItem("bazaro-quiz-lang", selectedLang);
    setLoading(true); setTranslating(selectedLang === "hi");
    try {
      const res = await fetch("https://opentdb.com/api.php?amount=10&category=9&difficulty=medium&type=multiple");
      const data = await res.json();
      let formatted = data.results.map((q) => {
        const opts = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
        return {
          question: decode(q.question),
          options: opts.map((o) => decode(o)),
          correct: decode(q.correct_answer),
          category: decode(q.category),
        };
      });
      if (selectedLang === "hi") {
        const translated = [];
        for (const q of formatted) {
          const hq = await translateToHindi(q.question);
          const hopts = [];
          for (const o of q.options) hopts.push(await translateToHindi(o));
          const hcorrect = await translateToHindi(q.correct);
          translated.push({ question: hq, options: hopts, correct: hcorrect, category: "Samanya Gyaan" });
        }
        formatted = translated;
      }
      setQuestions(formatted);
    } catch {
      if (selectedLang === "hi") {
        setQuestions([{ question: "Shopping Par Coins Kaunsi App Deti Hai?", options: ["Bazaro", "WhatsApp", "YouTube", "Maps"], correct: "Bazaro", category: "Bazaro" }]);
      } else {
        setQuestions([{ question: "Which App Gives Coins For Shopping?", options: ["Bazaro", "WhatsApp", "YouTube", "Maps"], correct: "Bazaro", category: "Bazaro" }]);
      }
    }
    setStarted(true); setLoading(false); setTranslating(false); setTimeLeft(600);
  };

  const spawnCoins = () => {
    const coins = Array.from({ length: 12 }, (_, i) => ({ id: Date.now() + i, left: 20 + Math.random() * 60, delay: Math.random() * 0.4 }));
    setFlyingCoins(coins);
    setTimeout(() => setFlyingCoins([]), 1800);
  };

  const selectAnswer = (opt) => {
    if (answers[current]) return;
    playSound(opt === questions[current].correct ? "correct" : "wrong");
    if (opt === questions[current].correct) {
      setShowCorrect(true); spawnCoins();
      setTimeout(() => setShowCorrect(false), 800);
    } else {
      setShake(true); setTimeout(() => setShake(false), 500);
    }
    setAnswers({ ...answers, [current]: opt });
  };

  const finishQuiz = async () => {
    setFinished(true); clearTimeout(timerRef.current);
    let correctCount = 0;
    questions.forEach((q, i) => { if (answers[i] === q.correct) correctCount++; });
    const percent = Math.round((correctCount / questions.length) * 100);
    let coinChange = 0; let msg = "";
    if (percent >= 70) { coinChange = 10; msg = lang === "hi" ? "🏆 Shandar! 70%+ Score!" : "🏆 Excellent! 70%+ Score!"; playSound("win"); spawnCoins(); }
    else { coinChange = 0; msg = lang === "hi" ? "😢 70% Se Kam Hua - Aaj 0 Coins, Kal Fir Try Karo!" : "😢 Below 70% - 0 Coins Today, Try Again Tomorrow!"; playSound("wrong"); }
    setResult({ correctCount, total: questions.length, percent, coinChange, msg });
    if (user) {
      const { data: prof } = await supabase.from("profiles").select("coins").eq("id", user.id).single();
      const newCoins = Math.max(0, (prof?.coins || 0) + coinChange);
      await supabase.from("profiles").update({ coins: newCoins }).eq("id", user.id);
      await supabase.from("coin_history").insert({ user_id: user.id, coins_change: coinChange, type: "quiz_win", note: `Daily Quiz (${lang === "hi" ? "Hindi" : "English"}): ${correctCount}/${questions.length} Correct (${percent}%)` });
      await supabase.from("quiz_answers").insert({ user_id: user.id, quiz_id: `quiz-${new Date().toISOString().split("T")[0]}`, selected_option: correctCount, is_correct: percent >= 70 });
      window.dispatchEvent(new CustomEvent("coinsUpdated", { detail: newCoins }));
    }
  };

  if (loading) return <div style={{ padding: 40, textAlign: "center" }}>⏳ Loading...</div>;
  if (translating) return <div style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 50 }}>🌐</div><h3>Hindi Me Translate Ho Raha Hai...</h3><p style={{ color: "#64748b", fontSize: 13 }}>Thoda Wait Karo, 10 Questions Translate Ho Rahe Hai</p></div>;
  if (alreadyPlayed) return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <div style={{ fontSize: 60, animation: "bounce 1s infinite" }}>✅</div>
      <h2>{lang === "hi" ? "Aaj Ka Quiz Ho Gaya!" : "Already Played Today!"}</h2>
      <p>{lang === "hi" ? "Naya Quiz Kal Subah 12 Baje Aayega." : "New Quiz Tomorrow At 12 AM."}</p>
      <a href="/">← Back To Home</a>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>
    </div>
  );

  if (!started) {
    const isHi = lang === "hi";
    return (
      <div style={{ maxWidth: 480, margin: "20px auto", padding: 20 }}>
        <style>{`
          @keyframes float{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-12px) rotate(5deg)}}
          @keyframes popIn{from{transform:scale(0.8);opacity:0}to{transform:scale(1);opacity:1}}
          .quiz-start{animation:popIn 0.5s ease}
          .lang-btn{transition:all 0.2s;cursor:pointer}
          .lang-btn:hover{transform:scale(1.05);box-shadow:0 10px 25px rgba(0,0,0,0.15)}
          .start-btn{transition:all 0.2s}
          .start-btn:hover{transform:scale(1.03);box-shadow:0 10px 25px rgba(0,0,0,0.2)}
          .start-btn:active{transform:scale(0.97)}
        `}</style>
        <div className="quiz-start" style={{ background: "#fff", borderRadius: 24, padding: 24, textAlign: "center", boxShadow: "0 15px 40px rgba(0,0,0,0.12)" }}>
          <div style={{ fontSize: 64, animation: "float 2s infinite" }}>🎯</div>
          <h2 style={{ margin: "10px 0 4px", fontSize: 24 }}>Daily Advance Quiz</h2>
          <p style={{ color: "#64748b", fontSize: 13 }}>{isHi ? "Roz 10 Naye Sawal — Internet Se Automatic" : "Daily 10 New Questions — Auto From Internet"}</p>
          <div style={{ margin: "16px 0 6px", fontWeight: 800, fontSize: 13 }}>🌐 {isHi ? "Bhasha Chuno / Choose Language" : "Choose Language / Bhasha Chuno"}</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => { playSound("click"); setLang("en"); }} className="lang-btn" style={{ flex: 1, padding: 14, borderRadius: 14, border: lang === "en" ? "3px solid #0f172a" : "1px solid #e2e8f0", background: lang === "en" ? "#0f172a" : "#f8fafc", color: lang === "en" ? "#fff" : "#000", fontWeight: 900 }}>
              🇬🇧 English<br /><span style={{ fontSize: 11, fontWeight: 400, opacity: 0.7 }}>English Quiz</span>
            </button>
            <button onClick={() => { playSound("click"); setLang("hi"); }} className="lang-btn" style={{ flex: 1, padding: 14, borderRadius: 14, border: lang === "hi" ? "3px solid #ea580c" : "1px solid #e2e8f0", background: lang === "hi" ? "#fff7ed" : "#f8fafc", color: "#000", fontWeight: 900 }}>
              🇮🇳 हिंदी<br /><span style={{ fontSize: 11, fontWeight: 400, opacity: 0.7 }}>Hindi Quiz</span>
            </button>
          </div>
          <p style={{ fontSize: 11, color: "#94a3b8", margin: "6px 0 14px" }}>{isHi ? "Chuni Hui Bhasha Me Hi Quiz Aayega" : "Quiz Will Come In Selected Language"}</p>
          <div style={{ background: "linear-gradient(135deg,#fef9c3,#fde047)", borderRadius: 14, padding: 14, textAlign: "left", fontSize: 13, lineHeight: 1.9, margin: "0 0 16px" }}>
            <div>📝 <b>{isHi ? "Sawal:" : "Questions:"}</b> 10 Daily</div>
            <div>⏰ <b>{isHi ? "Samay:" : "Total Time:"}</b> 10:00 Minutes</div>
            <div>🔄 <b>Prev / Next:</b> {isHi ? "Jawab Badal Sakte Ho" : "You Can Change Answer"}</div>
            <div>🏆 <b>7+ {isHi ? "Sahi (70%+) = +10 Coins" : "Correct (70%+) = +10 Coins"}</b></div>
            <div>😢 <b>6 {isHi ? "Ya Kam = 0 Coins" : "Or Less = 0 Coins"}</b></div>
          </div>
          <button onClick={() => startQuiz(lang)} className="start-btn" style={{ width: "100%", padding: 16, border: "none", borderRadius: 14, background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff", fontWeight: 900, fontSize: 16, cursor: "pointer" }}>
            {isHi ? "🚀 Quiz Shuru Karo" : "🚀 Start Quiz"} ({isHi ? "हिंदी" : "English"})
          </button>
          <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 10 }}>🔊 Sound On Rakho — Sahi/Galat Pe Sound Aayega</p>
        </div>
      </div>
    );
  }

  if (finished && result) {
    const isHi = lang === "hi";
    return (
      <div style={{ maxWidth: 480, margin: "20px auto", padding: 20 }}>
        <style>{`
          @keyframes confetti{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(300px) rotate(360deg);opacity:0}}
          @keyframes popIn{from{transform:scale(0.8);opacity:0}to{transform:scale(1);opacity:1}}
        `}</style>
        <div style={{ position: "relative", background: "#fff", borderRadius: 24, padding: 24, textAlign: "center", boxShadow: "0 15px 40px rgba(0,0,0,0.12)", animation: "popIn 0.5s ease", overflow: "hidden" }}>
          {result.coinChange > 0 && Array.from({ length: 20 }).map((_, i) => (
            <span key={i} style={{ position: "absolute", top: 0, left: `${i * 5}%`, fontSize: 20, animation: `confetti ${1 + Math.random()}s ease-in infinite`, animationDelay: `${Math.random()}s` }}>{["🎉", "🪙", "⭐", "✨"][i % 4]}</span>
          ))}
          <div style={{ fontSize: 56 }}>{result.percent >= 70 ? "🏆" : "😢"}</div>
          <h2>{result.msg}</h2>
          <p style={{ fontSize: 18 }}>Score: <b>{result.correctCount} / {result.total}</b> ({result.percent}%)</p>
          <p style={{ fontSize: 13, color: "#64748b" }}>{isHi ? "Laga Samay:" : "Time Taken:"} {formatTime(600 - timeLeft)}</p>
          <div style={{ background: result.coinChange > 0 ? "linear-gradient(135deg,#dcfce7,#86efac)" : "#f1f5f9", padding: 16, borderRadius: 14, fontWeight: 900, marginTop: 12, fontSize: 16 }}>
            {result.coinChange > 0 ? `🪙 +${result.coinChange} Coins Added!` : isHi ? `0 Coins Aaj - Kal Fir Try Karo!` : `0 Coins Today - Try Again Tomorrow!`}
          </div>
        </div>
        <h3 style={{ marginTop: 20 }}>{isHi ? "📋 Jawab Dekho" : "📋 Review Answers"}</h3>
        {questions.map((q, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 14, marginBottom: 10, borderLeft: answers[i] === q.correct ? "5px solid #22c55e" : "5px solid #ef4444" }}>
            <b style={{ fontSize: 13 }}>{i + 1}. {q.question}</b>
            <div style={{ fontSize: 13, marginTop: 6 }}>{isHi ? "Tumhara Jawab:" : "Your Answer:"} <b>{answers[i] || (isHi ? "Jawab Nahi Diya" : "Not Answered")}</b></div>
            <div style={{ fontSize: 13 }}>{isHi ? "Sahi Jawab:" : "Correct Answer:"} <b style={{ color: "#22c55e" }}>{q.correct}</b></div>
          </div>
        ))}
        <a href="/" style={{ display: "block", textAlign: "center", padding: 14, background: "#0f172a", color: "#fff", borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>← {isHi ? "Home Pe Wapas" : "Back To Home"}</a>
      </div>
    );
  }

  const q = questions[current];
  const isHi = lang === "hi";
  return (
    <div style={{ maxWidth: 480, margin: "20px auto", padding: 16 }}>
      <style>{`
        @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
        @keyframes coinFly{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-200px) scale(1.6) rotate(360deg);opacity:0}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        .opt-btn{transition:all 0.2s}
        .opt-btn:hover{transform:scale(1.03) translateX(4px);box-shadow:0 8px 20px rgba(0,0,0,0.12);border-color:#0f172a !important}
        .opt-btn:active{transform:scale(0.97)}
        .nav-btn{transition:all 0.2s}
        .nav-btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,0.15)}
        .shake{animation:shake 0.4s ease}
      `}</style>
      {flyingCoins.map(c => (
        <span key={c.id} style={{ position: "fixed", left: `${c.left}%`, bottom: "30%", fontSize: 32, zIndex: 999, animation: `coinFly 1.2s ease-out forwards`, animationDelay: `${c.delay}s`, pointerEvents: "none" }}>🪙</span>
      ))}
      {showCorrect && <div style={{ position: "fixed", top: "40%", left: "50%", transform: "translateX(-50%)", fontSize: 48, zIndex: 1000, animation: "pulse 0.5s ease", pointerEvents: "none" }}>✅ +1</div>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0f172a", color: "#fff", padding: "12px 16px", borderRadius: 14 }}>
        <b style={{ color: timeLeft <= 60 ? "#f87171" : "#fff", animation: timeLeft <= 60 ? "pulse 1s infinite" : "none" }}>⏰ {formatTime(timeLeft)}</b>
        <button onClick={() => { playSound("click"); setPaused(!paused); }} style={{ background: "#fde047", border: "none", padding: "6px 12px", borderRadius: 999, fontWeight: 800, cursor: "pointer" }}>{paused ? (isHi ? "▶️ Chalu" : "▶️ Resume") : (isHi ? "⏸️ Roko" : "⏸️ Pause")}</button>
        <span style={{ fontSize: 12, opacity: 0.8 }}>{isHi ? "Sawal" : "Q"} {current + 1} / {questions.length} • {isHi ? "हिंदी" : "English"}</span>
      </div>
      {paused && <div style={{ background: "#fef3c7", padding: 12, borderRadius: 12, textAlign: "center", marginTop: 10, fontWeight: 800 }}>{isHi ? "⏸️ Ruka Hua Hai — Chalu Karke Aage Badho" : "⏸️ Paused — Resume To Continue"}</div>}
      <div style={{ display: "flex", gap: 6, margin: "14px 0" }}>
        {questions.map((_, i) => (
          <button key={i} onClick={() => { playSound("click"); setCurrent(i); }} className="nav-btn" style={{ flex: 1, height: 34, borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 800, background: answers[i] ? "#22c55e" : i === current ? "#0f172a" : "#e2e8f0", color: answers[i] || i === current ? "#fff" : "#000" }}>{i + 1}</button>
        ))}
      </div>
      <div className={shake ? "shake" : ""} style={{ background: "#fff", borderRadius: 20, padding: 20, boxShadow: "0 8px 25px rgba(0,0,0,0.08)" }}>
        <div style={{ fontSize: 11, color: "#64748b" }}>Category: {q.category}</div>
        <h3 style={{ fontSize: 16, margin: "8px 0 14px", lineHeight: 1.5 }}>{q.question}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map((opt, i) => {
            const isSelected = answers[current] === opt;
            const isCorrectOpt = answers[current] && opt === q.correct;
            const isWrongOpt = isSelected && opt !== q.correct;
            return (
              <button key={i} onClick={() => selectAnswer(opt)} className="opt-btn" style={{ textAlign: "left", padding: 14, borderRadius: 12, border: isCorrectOpt ? "2px solid #22c55e" : isWrongOpt ? "2px solid #ef4444" : isSelected ? "2px solid #0f172a" : "1px solid #e2e8f0", background: isCorrectOpt ? "#dcfce7" : isWrongOpt ? "#fee2e2" : isSelected ? "#fef08a" : "#f8fafc", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
                {isCorrectOpt ? "✅ " : isWrongOpt ? "❌ " : `${["A", "B", "C", "D"][i]}. `}{opt}
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button onClick={() => { playSound("click"); current > 0 && setCurrent(current - 1); }} disabled={current === 0} className="nav-btn" style={{ flex: 1, padding: 13, borderRadius: 12, border: "1px solid #e2e8f0", background: "#fff", fontWeight: 800, cursor: "pointer" }}>← {isHi ? "Pichla" : "Previous"}</button>
          {current + 1 < questions.length ? (
            <button onClick={() => { playSound("click"); setCurrent(current + 1); }} className="nav-btn" style={{ flex: 1, padding: 13, borderRadius: 12, border: "none", background: "#0f172a", color: "#fff", fontWeight: 800, cursor: "pointer" }}>{isHi ? "Agla" : "Next"} →</button>
          ) : (
            <button onClick={finishQuiz} className="nav-btn" style={{ flex: 1, padding: 13, borderRadius: 12, border: "none", background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", fontWeight: 900, cursor: "pointer" }}>🏁 {isHi ? "Khatam Karo" : "Finish Quiz"}</button>
          )}
        </div>
      </div>
      <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", marginTop: 10 }}>{isHi ? `Jawab Diye: ${Object.keys(answers).length} / ${questions.length} • Jawab Kabhi Bhi Badal Sakte Ho` : `Answered: ${Object.keys(answers).length} / ${questions.length} • You Can Change Answer Anytime`}</p>
    </div>
  );
}
