import React, { useState, useEffect, useRef } from "react";

// ─── Inline styles as a design system ───────────────────────────────────────
const DS = {
  page: {
    minHeight: "100vh",
    background: "#080c14",
    color: "#e8eaf0",
    fontFamily: "'DM Sans', sans-serif",
    padding: "48px 32px",
    position: "relative",
    overflow: "hidden",
  },
  glow: {
    position: "fixed",
    borderRadius: "50%",
    filter: "blur(120px)",
    pointerEvents: "none",
    zIndex: 0,
  },
  heroTitle: {
    fontSize: "clamp(2rem, 5vw, 3.2rem)",
    fontFamily: "'Bebas Neue', cursive",
    letterSpacing: "0.08em",
    margin: 0,
    background: "linear-gradient(135deg, #ffffff 30%, #4ade80 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    lineHeight: 1.1,
  },
  sub: {
    color: "#64748b",
    fontSize: "0.95rem",
    marginTop: "6px",
    letterSpacing: "0.04em",
    fontFamily: "'DM Sans', sans-serif",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
    marginTop: "40px",
    position: "relative",
    zIndex: 1,
  },
  card: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "20px",
    padding: "24px",
    position: "relative",
    overflow: "hidden",
    transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
    backdropFilter: "blur(10px)",
  },
  cardIcon: {
    fontSize: "28px",
    lineHeight: 1,
    marginBottom: "12px",
    display: "block",
  },
  cardTitle: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "1.35rem",
    letterSpacing: "0.1em",
    color: "#ffffff",
    margin: "0 0 16px",
  },
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#e8eaf0",
    fontSize: "0.88rem",
    padding: "10px 14px",
    marginBottom: "10px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.2s",
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "#fff",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    fontSize: "0.85rem",
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.15s",
    letterSpacing: "0.02em",
    marginTop: "4px",
  },
  btnGhost: {
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.12)",
  },
  result: {
    marginTop: "14px",
    padding: "12px 16px",
    background: "rgba(34,197,94,0.1)",
    border: "1px solid rgba(34,197,94,0.25)",
    borderRadius: "10px",
    fontSize: "0.88rem",
    color: "#86efac",
    fontWeight: 600,
  },
  bigNum: {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: "3rem",
    color: "#4ade80",
    letterSpacing: "0.05em",
    lineHeight: 1,
    margin: "8px 0 16px",
  },
  badge: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "99px",
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  progressBar: {
    background: "rgba(255,255,255,0.08)",
    borderRadius: "99px",
    height: "6px",
    overflow: "hidden",
    marginTop: "8px",
  },
  progressFill: {
    height: "100%",
    borderRadius: "99px",
    background: "linear-gradient(90deg, #22c55e, #4ade80)",
    transition: "width 0.5s ease",
  },
};

// Hover utility — wraps a card with hover state
function Card({ children, accent = "#22c55e", style = {} }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...DS.card,
        borderColor: hovered ? `${accent}44` : "rgba(255,255,255,0.07)",
        boxShadow: hovered ? `0 0 32px ${accent}18` : "none",
        transform: hovered ? "translateY(-4px)" : "none",
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  );
}

function Btn({ children, onClick, ghost = false, style = {} }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      style={{
        ...DS.btn,
        ...(ghost ? DS.btnGhost : {}),
        transform: pressed ? "scale(0.96)" : "scale(1)",
        ...style,
      }}
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
    >
      {children}
    </button>
  );
}

// ─── BMI Card ────────────────────────────────────────────────────────────────
function BMICard() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const getBMILabel = (val) => {
    if (val < 18.5) return { label: "Underweight", color: "#60a5fa" };
    if (val < 25) return { label: "Healthy", color: "#4ade80" };
    if (val < 30) return { label: "Overweight", color: "#fb923c" };
    return { label: "Obese", color: "#f87171" };
  };

  const calc = () => {
    if (!weight || !height) return;
    const h = height / 100;
    setBmi((weight / (h * h)).toFixed(1));
  };

  const info = bmi ? getBMILabel(parseFloat(bmi)) : null;

  return (
    <Card accent="#60a5fa">
      <span style={DS.cardIcon}>📊</span>
      <h2 style={DS.cardTitle}>BMI Calculator</h2>
      <input
        style={DS.input}
        placeholder="Weight (kg)"
        type="number"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        onFocus={(e) => (e.target.style.borderColor = "#60a5fa")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
      />
      <input
        style={DS.input}
        placeholder="Height (cm)"
        type="number"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        onFocus={(e) => (e.target.style.borderColor = "#60a5fa")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
      />
      <Btn onClick={calc} style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
        ⚡ Calculate
      </Btn>
      {bmi && info && (
        <div style={DS.result}>
          <span style={{ fontSize: "1.4rem", fontWeight: 800, color: info.color }}>{bmi}</span>
          {"  "}
          <span style={{ ...DS.badge, background: `${info.color}22`, color: info.color }}>
            {info.label}
          </span>
        </div>
      )}
    </Card>
  );
}

// ─── Calorie Card ────────────────────────────────────────────────────────────
function CalorieCard() {
  const [calories, setCalories] = useState("");
  const [burn, setBurn] = useState(null);
  const [activity, setActivity] = useState("moderate");

  const multipliers = { low: 0.6, moderate: 0.85, high: 1.1 };

  const estimate = () => {
    if (!calories) return;
    setBurn((calories * multipliers[activity]).toFixed(0));
  };

  return (
    <Card accent="#fb923c">
      <span style={DS.cardIcon}>🔥</span>
      <h2 style={DS.cardTitle}>Calorie Tracker</h2>
      <input
        style={DS.input}
        placeholder="Calories consumed"
        type="number"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        onFocus={(e) => (e.target.style.borderColor = "#fb923c")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
      />
      <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
        {["low", "moderate", "high"].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setActivity(lvl)}
            style={{
              flex: 1,
              padding: "6px 4px",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: activity === lvl ? "#fb923c" : "rgba(255,255,255,0.1)",
              background: activity === lvl ? "rgba(251,146,60,0.15)" : "transparent",
              color: activity === lvl ? "#fb923c" : "#94a3b8",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              textTransform: "capitalize",
              transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {lvl}
          </button>
        ))}
      </div>
      <Btn onClick={estimate} style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}>
        🔥 Estimate Burn
      </Btn>
      {burn && (
        <div style={DS.result}>
          Est. burn: <span style={{ color: "#fb923c", fontSize: "1.3rem", fontWeight: 800 }}>{burn}</span> kcal
        </div>
      )}
    </Card>
  );
}

// ─── Water Tracker Card ──────────────────────────────────────────────────────
function WaterCard() {
  const [water, setWater] = useState(0);
  const goal = 8;
  const pct = Math.min((water / goal) * 100, 100);

  return (
    <Card accent="#38bdf8">
      <span style={DS.cardIcon}>💧</span>
      <h2 style={DS.cardTitle}>Water Tracker</h2>
      <div style={DS.bigNum}>{water}<span style={{ fontSize: "1.2rem", color: "#94a3b8", marginLeft: 4 }}>/ {goal}</span></div>
      <div style={{ fontSize: "0.8rem", color: "#64748b", marginBottom: "8px" }}>glasses today</div>
      <div style={DS.progressBar}>
        <div style={{ ...DS.progressFill, width: `${pct}%`, background: "linear-gradient(90deg, #0ea5e9, #38bdf8)" }} />
      </div>
      {pct >= 100 && (
        <div style={{ ...DS.result, marginBottom: "10px" }}>🎉 Goal reached! Stay hydrated!</div>
      )}
      <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
        <Btn onClick={() => setWater((w) => Math.min(w + 1, 20))} style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", flex: 1 }}>
          + Add Glass
        </Btn>
        <Btn ghost onClick={() => setWater(0)} style={{ flex: 1 }}>
          Reset
        </Btn>
      </div>
    </Card>
  );
}

// ─── Workout Timer Card ──────────────────────────────────────────────────────
function TimerCard() {
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const [initial, setInitial] = useState(30);
  const intervalRef = useRef(null);

  const presets = [30, 60, 90, 120];

  const start = () => {
    if (running || seconds === 0) return;
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setSeconds(initial);
  };

  const setPreset = (val) => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setInitial(val);
    setSeconds(val);
  };

  const pct = ((initial - seconds) / initial) * 100;

  return (
    <Card accent="#a78bfa">
      <span style={DS.cardIcon}>⏱</span>
      <h2 style={DS.cardTitle}>Workout Timer</h2>
      <div style={DS.bigNum} id="timer-display">
        {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
      </div>
      <div style={DS.progressBar}>
        <div style={{ ...DS.progressFill, width: `${pct}%`, background: "linear-gradient(90deg, #8b5cf6, #a78bfa)" }} />
      </div>
      <div style={{ display: "flex", gap: "6px", margin: "12px 0" }}>
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => setPreset(p)}
            style={{
              flex: 1,
              padding: "5px 0",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: initial === p ? "#a78bfa" : "rgba(255,255,255,0.1)",
              background: initial === p ? "rgba(167,139,250,0.15)" : "transparent",
              color: initial === p ? "#a78bfa" : "#64748b",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
            }}
          >
            {p}s
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <Btn onClick={start} disabled={running} style={{ background: "linear-gradient(135deg, #8b5cf6, #7c3aed)", flex: 1 }}>
          {running ? "⏳ Running…" : "▶ Start"}
        </Btn>
        <Btn ghost onClick={reset} style={{ flex: 1 }}>
          ↺ Reset
        </Btn>
      </div>
      {seconds === 0 && (
        <div style={DS.result}>🏁 Time's up! Great work!</div>
      )}
    </Card>
  );
}

// ─── Step Counter Card ───────────────────────────────────────────────────────
function StepCard() {
  const [steps, setSteps] = useState(0);
  const [input, setInput] = useState("");
  const goal = 10000;
  const pct = Math.min((steps / goal) * 100, 100);
  const circumference = 2 * Math.PI * 38;
  const strokeDash = circumference - (pct / 100) * circumference;

  return (
    <Card accent="#f472b6">
      <span style={DS.cardIcon}>🦶</span>
      <h2 style={DS.cardTitle}>Step Counter</h2>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <svg width="90" height="90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="7" />
          <circle
            cx="45" cy="45" r="38"
            fill="none"
            stroke="#f472b6"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDash}
            transform="rotate(-90 45 45)"
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
          <text x="45" y="49" textAnchor="middle" fill="#f472b6" fontSize="13" fontWeight="700" fontFamily="'DM Sans', sans-serif">
            {pct.toFixed(0)}%
          </text>
        </svg>
        <div>
          <div style={{ ...DS.bigNum, fontSize: "2rem" }}>{steps.toLocaleString()}</div>
          <div style={{ fontSize: "0.78rem", color: "#64748b" }}>/ {goal.toLocaleString()} goal</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <input
          style={{ ...DS.input, marginBottom: 0, flex: 1 }}
          placeholder="Add steps"
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Btn
          onClick={() => { setSteps((s) => s + (parseInt(input) || 0)); setInput(""); }}
          style={{ background: "linear-gradient(135deg, #ec4899, #be185d)", marginTop: 0 }}
        >
          +
        </Btn>
      </div>
      <Btn ghost onClick={() => setSteps(0)} style={{ marginTop: "8px", width: "100%", justifyContent: "center" }}>
        Reset
      </Btn>
    </Card>
  );
}

// ─── Sleep Tracker Card ──────────────────────────────────────────────────────
function SleepCard() {
  const [bedtime, setBedtime] = useState("22:30");
  const [waketime, setWaketime] = useState("06:30");
  const [hours, setHours] = useState(null);

  const calcSleep = () => {
    const [bh, bm] = bedtime.split(":").map(Number);
    const [wh, wm] = waketime.split(":").map(Number);
    let mins = (wh * 60 + wm) - (bh * 60 + bm);
    if (mins < 0) mins += 24 * 60;
    setHours((mins / 60).toFixed(1));
  };

  const quality = hours
    ? hours >= 7 && hours <= 9
      ? { label: "Great sleep!", color: "#4ade80" }
      : hours >= 6
      ? { label: "Could be better", color: "#fb923c" }
      : { label: "Needs improvement", color: "#f87171" }
    : null;

  return (
    <Card accent="#818cf8">
      <span style={DS.cardIcon}>😴</span>
      <h2 style={DS.cardTitle}>Sleep Tracker</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
        <div>
          <label style={{ fontSize: "0.72rem", color: "#64748b", display: "block", marginBottom: 4 }}>Bedtime</label>
          <input type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)} style={{ ...DS.input, marginBottom: 0 }} />
        </div>
        <div>
          <label style={{ fontSize: "0.72rem", color: "#64748b", display: "block", marginBottom: 4 }}>Wake up</label>
          <input type="time" value={waketime} onChange={(e) => setWaketime(e.target.value)} style={{ ...DS.input, marginBottom: 0 }} />
        </div>
      </div>
      <Btn onClick={calcSleep} style={{ marginTop: "12px", background: "linear-gradient(135deg, #6366f1, #4f46e5)" }}>
        🌙 Calculate
      </Btn>
      {hours && quality && (
        <div style={DS.result}>
          <span style={{ color: quality.color, fontSize: "1.4rem", fontWeight: 800 }}>{hours}h</span>
          {" "}
          <span style={{ ...DS.badge, background: `${quality.color}22`, color: quality.color }}>{quality.label}</span>
        </div>
      )}
    </Card>
  );
}

// ─── Motivation Card ─────────────────────────────────────────────────────────
const QUOTES = [
  { text: "Push yourself, because no one else will.", author: "Unknown" },
  { text: "Small progress every day leads to big results.", author: "FitBuddy" },
  { text: "Your body can do it. It's your mind you need to convince.", author: "Unknown" },
  { text: "No excuses. Just results.", author: "FitBuddy" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
];

function MotivationCard() {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setIdx((i) => (i + 1) % QUOTES.length);
      setFade(true);
    }, 200);
  };

  return (
    <Card accent="#fbbf24" style={{ gridColumn: "span 2" }}>
      <span style={DS.cardIcon}>🧠</span>
      <h2 style={DS.cardTitle}>Daily Motivation</h2>
      <div
        style={{
          padding: "20px",
          background: "rgba(251,191,36,0.06)",
          borderRadius: "12px",
          border: "1px solid rgba(251,191,36,0.15)",
          marginBottom: "16px",
          transition: "opacity 0.2s",
          opacity: fade ? 1 : 0,
        }}
      >
        <p style={{ fontSize: "1.05rem", fontStyle: "italic", color: "#e2e8f0", margin: "0 0 8px", lineHeight: 1.6 }}>
          "{QUOTES[idx].text}"
        </p>
        <p style={{ fontSize: "0.78rem", color: "#fbbf24", margin: 0, fontWeight: 600 }}>— {QUOTES[idx].author}</p>
      </div>
      <Btn onClick={next} style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
        ✨ New Quote
      </Btn>
    </Card>
  );
}

// ─── Streak Card ─────────────────────────────────────────────────────────────
function StreakCard() {
  const [streak, setStreak] = useState(0);
  const milestones = [3, 7, 14, 30];
  const next = milestones.find((m) => m > streak) || 30;

  return (
    <Card accent="#f87171">
      <span style={DS.cardIcon}>🔥</span>
      <h2 style={DS.cardTitle}>Streak Tracker</h2>
      <div style={DS.bigNum}>{streak}<span style={{ fontSize: "1rem", color: "#94a3b8", marginLeft: 4 }}>days</span></div>
      <div style={{ fontSize: "0.78rem", color: "#64748b", marginBottom: "12px" }}>
        Next milestone: <span style={{ color: "#f87171", fontWeight: 700 }}>{next} days</span>
      </div>
      <div style={DS.progressBar}>
        <div style={{ ...DS.progressFill, width: `${Math.min((streak / next) * 100, 100)}%`, background: "linear-gradient(90deg, #ef4444, #f87171)" }} />
      </div>
      <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
        <Btn onClick={() => setStreak((s) => s + 1)} style={{ background: "linear-gradient(135deg, #ef4444, #dc2626)", flex: 1 }}>
          ✅ Log Today
        </Btn>
        <Btn ghost onClick={() => setStreak(0)} style={{ flex: 1 }}>
          Reset
        </Btn>
      </div>
    </Card>
  );
}

// ─── Main Features Page ───────────────────────────────────────────────────────
export default function Features() {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={DS.page}>

        {/* Ambient glows */}
        <div style={{ ...DS.glow, width: 400, height: 400, background: "#22c55e22", top: -100, right: "20%" }} />
        <div style={{ ...DS.glow, width: 300, height: 300, background: "#3b82f618", bottom: 100, left: "10%" }} />

        {/* Header */}
        <div style={{ textAlign: "center", position: "relative", zIndex: 1, marginBottom: "8px" }}>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#22c55e", fontWeight: 700, textTransform: "uppercase", marginBottom: "10px" }}>
            ● LIVE DASHBOARD
          </div>
          <h1 style={DS.heroTitle}>💪 FitBuddy Fitness Toolkit</h1>
          <p style={DS.sub}>Your all-in-one free fitness dashboard</p>
        </div>

        {/* Cards grid */}
        <div style={DS.grid}>
          <BMICard />
          <CalorieCard />
          <WaterCard />
          <TimerCard />
          <StepCard />
          <SleepCard />
          <StreakCard />
          <MotivationCard />
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "48px", color: "#334155", fontSize: "0.78rem", position: "relative", zIndex: 1 }}>
          Built with ❤️ — FitBuddy v2.0
        </div>
      </div>
    </>
  );
}