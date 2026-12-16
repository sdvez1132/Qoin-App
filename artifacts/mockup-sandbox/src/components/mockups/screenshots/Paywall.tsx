const C = {
  bg: "#F0F4FF", card: "#FFFFFF", primary: "#00C47A", primaryFg: "#FFFFFF",
  fg: "#1A1040", muted: "#E4ECFF", mutedFg: "#6A7DB0", border: "#D1DCFA",
  accent: "#FFBB00",
  lessonMuted: "#D0F5E8", lesson: "#00C47A",
  achievement: "#A855F7", achievementMuted: "#F3E8FF",
  r: 20,
};

function Check({ color }: { color: string }) {
  return (
    <div style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontSize: 11, color }}>✓</span>
    </div>
  );
}

function X() {
  return (
    <div style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontSize: 11, color: "#CBD5E1" }}>✕</span>
    </div>
  );
}

function StatusBar() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px 6px", backgroundColor: "#1A1040" }}>
      <span style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 15, color: "#fff" }}>9:41</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: "1.5px solid rgba(255,255,255,0.6)", position: "relative", display: "flex", alignItems: "center", padding: "0 2px" }}>
            <div style={{ width: "80%", height: 7, backgroundColor: C.primary, borderRadius: 1.5 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Paywall() {
  return (
    <div style={{ width: 390, minHeight: 844, backgroundColor: "#1A1040", fontFamily: "Inter", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <StatusBar />

      {/* Hero */}
      <div style={{ padding: "20px 20px 16px", textAlign: "center" }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>✨</div>
        <div style={{ fontSize: 26, color: "#fff", fontWeight: 800, lineHeight: 1.2, marginBottom: 6 }}>Unlock Qoin Wealth</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>Help your kids build real money skills with AI-powered lessons and guided tasks</div>
      </div>

      {/* Plans */}
      <div style={{ padding: "0 16px", display: "flex", gap: 10, marginBottom: 14 }}>

        {/* Family plan */}
        <div style={{ flex: 1, backgroundColor: "#232B4A", borderRadius: 18, padding: "16px 14px", border: "1.5px solid rgba(255,255,255,0.1)" }}>
          <div style={{ backgroundColor: C.achievement, borderRadius: 8, padding: "3px 8px", display: "inline-block", marginBottom: 10 }}>
            <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>7-DAY FREE TRIAL</span>
          </div>
          <div style={{ fontSize: 15, color: "#fff", fontWeight: 700, marginBottom: 4 }}>Family</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 12 }}>
            <span style={{ fontSize: 28, color: "#fff", fontWeight: 800 }}>$4.99</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>/mo</span>
          </div>
          {[
            { text: "Up to 3 children", ok: true },
            { text: "All lessons", ok: true },
            { text: "1 AI lesson/day", ok: true },
            { text: "Unlimited children", ok: false },
          ].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              {f.ok ? <Check color={C.primary} /> : <X />}
              <span style={{ fontSize: 12, color: f.ok ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.35)" }}>{f.text}</span>
            </div>
          ))}
          <div style={{ backgroundColor: C.primary, borderRadius: 12, padding: "11px", textAlign: "center", marginTop: 12 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Try Free</span>
          </div>
        </div>

        {/* Unlimited plan */}
        <div style={{ flex: 1, background: "linear-gradient(145deg, #7C3AED 0%, #A855F7 100%)", borderRadius: 18, padding: "16px 14px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: 40, backgroundColor: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", bottom: -10, left: -10, width: 60, height: 60, borderRadius: 30, backgroundColor: "rgba(255,255,255,0.06)" }} />
          <div style={{ backgroundColor: C.accent, borderRadius: 8, padding: "3px 8px", display: "inline-block", marginBottom: 10 }}>
            <span style={{ fontSize: 10, color: "#3B2A00", fontWeight: 700 }}>BEST VALUE</span>
          </div>
          <div style={{ fontSize: 15, color: "#fff", fontWeight: 700, marginBottom: 4 }}>Unlimited</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 12 }}>
            <span style={{ fontSize: 28, color: "#fff", fontWeight: 800 }}>$9.99</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>/mo</span>
          </div>
          {[
            { text: "Unlimited children", ok: true },
            { text: "All lessons", ok: true },
            { text: "3 AI lessons/day", ok: true },
            { text: "Priority support", ok: true },
          ].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Check color="#fff" />
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.9)" }}>{f.text}</span>
            </div>
          ))}
          <div style={{ backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 12, padding: "11px", textAlign: "center", marginTop: 12, border: "1.5px solid rgba(255,255,255,0.4)" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Try Free</span>
          </div>
        </div>
      </div>

      {/* What's included */}
      <div style={{ margin: "0 16px 14px", backgroundColor: "#232B4A", borderRadius: 18, padding: "16px" }}>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Everything Included</div>
        {[
          { icon: "📚", text: "10+ built-in finance lessons with quizzes" },
          { icon: "✨", text: "AI-generated lessons tailored to each child" },
          { icon: "✅", text: "Photo-verified task completion" },
          { icon: "🎯", text: "Savings goals to build money habits" },
          { icon: "🔔", text: "Daily reminder notifications" },
        ].map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 18 }}>{f.icon}</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}>{f.text}</span>
          </div>
        ))}
      </div>

      {/* Free tier note + restore */}
      <div style={{ textAlign: "center", paddingBottom: 20 }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>
          Continue free with 1 child and built-in lessons
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
          Subscriptions renew automatically · Restore purchases
        </div>
      </div>
    </div>
  );
}
