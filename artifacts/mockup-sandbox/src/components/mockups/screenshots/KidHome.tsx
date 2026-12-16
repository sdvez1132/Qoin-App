const C = {
  bg: "#F0F4FF", card: "#FFFFFF", primary: "#00C47A", primaryFg: "#FFFFFF",
  fg: "#1A1040", muted: "#E4ECFF", mutedFg: "#6A7DB0", border: "#D1DCFA",
  accent: "#FFBB00", chore: "#FF7A00", choreMuted: "#FFE8CC",
  savings: "#3B82F6", savingsMuted: "#DBEAFE",
  lessonMuted: "#D0F5E8", lesson: "#00C47A",
  achievement: "#A855F7", achievementMuted: "#F3E8FF",
  r: 20,
};

function StatusBar() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px 6px", backgroundColor: C.bg }}>
      <span style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 15, color: C.fg }}>9:41</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="3" width="3" height="9" rx="1" fill={C.fg}/><rect x="4.5" y="2" width="3" height="10" rx="1" fill={C.fg}/><rect x="9" y="0.5" width="3" height="11.5" rx="1" fill={C.fg}/><rect x="13.5" y="0" width="3" height="12" rx="1" fill={C.fg}/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2C10.8 2 13.3 3.1 15.1 4.9L16 4C13.9 1.9 11.1 0.5 8 0.5 4.9 0.5 2.1 1.9 0 4l.9.9C2.7 3.1 5.2 2 8 2z" fill={C.fg}/><path d="M8 5C9.9 5 11.6 5.8 12.8 7L13.7 6.1C12.2 4.6 10.2 3.7 8 3.7s-4.2.9-5.7 2.4L3.2 7C4.4 5.8 6.1 5 8 5z" fill={C.fg}/><circle cx="8" cy="10" r="1.5" fill={C.fg}/></svg>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: `1.5px solid ${C.fg}`, position: "relative", display: "flex", alignItems: "center", padding: "0 2px" }}>
            <div style={{ width: "80%", height: 7, backgroundColor: C.primary, borderRadius: 1.5 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TabBar({ active }: { active: string }) {
  const tabs = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "learn", label: "Learn", icon: "📖" },
    { id: "tasks", label: "Tasks", icon: "✓" },
    { id: "family", label: "Family", icon: "👥" },
  ];
  return (
    <div style={{ display: "flex", backgroundColor: C.card, borderTop: `1px solid ${C.border}`, paddingBottom: 20, paddingTop: 8 }}>
      {tabs.map(t => (
        <div key={t.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <span style={{ fontSize: 20 }}>{t.icon}</span>
          <span style={{ fontFamily: "Inter", fontSize: 10, fontWeight: t.id === active ? 700 : 400, color: t.id === active ? C.primary : C.mutedFg }}>{t.label}</span>
        </div>
      ))}
    </div>
  );
}

export function KidHome() {
  return (
    <div style={{ width: 390, minHeight: 844, backgroundColor: C.bg, fontFamily: "Inter", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ padding: "12px 20px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, color: C.mutedFg, fontWeight: 500 }}>Good morning ✨</div>
          <div style={{ fontSize: 22, color: C.fg, fontWeight: 700 }}>Emma</div>
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: "#10B981", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>E</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px" }}>
        {/* Balance Card */}
        <div style={{ borderRadius: C.r, background: `linear-gradient(135deg, #00C47A 0%, #00A366 100%)`, padding: "24px 24px 20px", marginBottom: 14, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: 60, backgroundColor: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", bottom: -20, right: 30, width: 80, height: 80, borderRadius: 40, backgroundColor: "rgba(255,255,255,0.06)" }} />
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 500, marginBottom: 4 }}>Your Balance</div>
          <div style={{ fontSize: 48, color: "#fff", fontWeight: 800, lineHeight: 1, marginBottom: 6 }}>$24.50</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 400 }}>Keep it up! You're doing great 🌟</div>
        </div>

        {/* Savings Goal Card */}
        <div style={{ backgroundColor: C.card, borderRadius: C.r, padding: "16px 18px", marginBottom: 14, border: `1.5px solid ${C.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: C.mutedFg, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 3 }}>Savings Goal</div>
              <div style={{ fontSize: 17, color: C.fg, fontWeight: 700 }}>🚲 New Bike</div>
            </div>
            <div style={{ backgroundColor: C.savingsMuted, borderRadius: 10, padding: "4px 10px" }}>
              <span style={{ fontSize: 12, color: C.savings, fontWeight: 700 }}>49%</span>
            </div>
          </div>
          <div style={{ backgroundColor: C.muted, borderRadius: 6, height: 8, marginBottom: 8, overflow: "hidden" }}>
            <div style={{ width: "49%", height: "100%", backgroundColor: C.savings, borderRadius: 6 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: C.mutedFg }}>Saved: <b style={{ color: C.savings }}>$61.50</b></span>
            <span style={{ fontSize: 12, color: C.mutedFg }}>Goal: $125.00</span>
          </div>
        </div>

        {/* Today's Tasks */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 15, color: C.fg, fontWeight: 700, marginBottom: 10 }}>Today's Tasks</div>

          <div style={{ backgroundColor: C.card, borderRadius: C.r, padding: "14px 16px", marginBottom: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.choreMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 20 }}>🐕</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: C.fg, fontWeight: 600 }}>Walk the Dog</div>
              <div style={{ fontSize: 12, color: C.mutedFg }}>Earn $2.00</div>
            </div>
            <div style={{ backgroundColor: C.choreMuted, borderRadius: 10, padding: "4px 10px" }}>
              <span style={{ fontSize: 12, color: C.chore, fontWeight: 700 }}>To-Do</span>
            </div>
          </div>

          <div style={{ backgroundColor: C.card, borderRadius: C.r, padding: "14px 16px", marginBottom: 10, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.choreMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 20 }}>🧹</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: C.fg, fontWeight: 600 }}>Clean My Room</div>
              <div style={{ fontSize: 12, color: C.mutedFg }}>Earn $1.50</div>
            </div>
            <div style={{ backgroundColor: "#FEF9C3", borderRadius: 10, padding: "4px 10px" }}>
              <span style={{ fontSize: 12, color: "#92400E", fontWeight: 700 }}>Waiting</span>
            </div>
          </div>
        </div>

        {/* Recent Achievement */}
        <div style={{ backgroundColor: C.achievementMuted, borderRadius: C.r, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.achievement, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 20 }}>🏆</span>
          </div>
          <div>
            <div style={{ fontSize: 13, color: C.achievement, fontWeight: 700 }}>Lesson Complete!</div>
            <div style={{ fontSize: 12, color: "#6D28D9" }}>"What is Money?" — earned $1.00</div>
          </div>
        </div>
      </div>

      <TabBar active="home" />
    </div>
  );
}
