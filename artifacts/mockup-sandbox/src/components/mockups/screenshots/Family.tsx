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
        <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="3" width="3" height="9" rx="1" fill={C.fg}/><rect x="4.5" y="2" width="3" height="10" rx="1" fill={C.fg}/><rect x="13.5" y="0" width="3" height="12" rx="1" fill={C.fg}/></svg>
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

const children = [
  { name: "Emma", initial: "E", color: "#10B981", level: 3, balance: "$24.50", badge: "2 tasks pending", badgeColor: C.chore, badgeBg: "#FFE8CC" },
  { name: "Jack", initial: "J", color: "#F59E0B", level: 1, balance: "$8.75", badge: "On track!", badgeColor: "#00A366", badgeBg: "#D0F5E8" },
  { name: "Lily", initial: "L", color: "#3B82F6", level: 4, balance: "$51.20", badge: "Goal: Skateboard", badgeColor: "#3B82F6", badgeBg: "#DBEAFE" },
] as const;

export function Family() {
  return (
    <div style={{ width: 390, minHeight: 844, backgroundColor: C.bg, fontFamily: "Inter", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ padding: "12px 20px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 24, color: C.fg, fontWeight: 800 }}>Family</div>
          <div style={{ fontSize: 13, color: C.mutedFg, marginTop: 2 }}>Parent Mode · Alex</div>
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: C.muted, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 20 }}>⚙️</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px" }}>

        {/* Parent card */}
        <div style={{ backgroundColor: C.card, borderRadius: C.r, padding: "16px", marginBottom: 16, border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: `linear-gradient(135deg, #00C47A, #00A366)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>A</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, color: C.fg, fontWeight: 700 }}>Alex (Parent)</div>
            <div style={{ fontSize: 12, color: C.mutedFg }}>Managing 3 children</div>
          </div>
          <div style={{ backgroundColor: C.muted, borderRadius: 10, padding: "6px 12px" }}>
            <span style={{ fontSize: 12, color: C.mutedFg, fontWeight: 600 }}>Parent Mode</span>
          </div>
        </div>

        {/* Children section */}
        <div style={{ fontSize: 13, color: C.mutedFg, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Children</div>

        {children.map((child, i) => (
          <div key={i} style={{ backgroundColor: C.card, borderRadius: C.r, padding: "16px", marginBottom: 12, border: `1.5px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <div style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: child.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>{child.initial}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16, color: C.fg, fontWeight: 700 }}>{child.name}</span>
                  <div style={{ backgroundColor: C.muted, borderRadius: 8, padding: "2px 8px" }}>
                    <span style={{ fontSize: 11, color: C.mutedFg, fontWeight: 600 }}>Lv {child.level}</span>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: C.primary, fontWeight: 700, marginTop: 2 }}>Balance: {child.balance}</div>
              </div>
              <div style={{ backgroundColor: child.badgeBg as string, borderRadius: 10, padding: "4px 10px" }}>
                <span style={{ fontSize: 11, color: child.badgeColor as string, fontWeight: 600 }}>{child.badge}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1, backgroundColor: C.bg, borderRadius: 10, padding: "8px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: C.mutedFg }}>Switch to</div>
                <div style={{ fontSize: 12, color: C.fg, fontWeight: 700 }}>{child.name} →</div>
              </div>
              <div style={{ flex: 1, backgroundColor: C.bg, borderRadius: 10, padding: "8px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: C.mutedFg }}>Assign Task</div>
                <div style={{ fontSize: 12, color: C.fg, fontWeight: 700 }}>+ Add</div>
              </div>
            </div>
          </div>
        ))}

        {/* Add child button */}
        <div style={{ borderRadius: C.r, padding: "14px", border: `2px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: C.muted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 18, color: C.mutedFg }}>+</span>
          </div>
          <span style={{ color: C.mutedFg, fontWeight: 600, fontSize: 14 }}>Add a child</span>
        </div>

        {/* Subscription badge */}
        <div style={{ background: "linear-gradient(135deg, #1A1040 0%, #2D1A70 100%)", borderRadius: C.r, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 13, color: C.achievement, fontWeight: 700 }}>✨ Qoin Wealth Family</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Unlimited AI lessons · $4.99/mo</div>
          </div>
          <div style={{ backgroundColor: C.achievement, borderRadius: 10, padding: "6px 12px" }}>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Manage</span>
          </div>
        </div>
      </div>

      <TabBar active="family" />
    </div>
  );
}
