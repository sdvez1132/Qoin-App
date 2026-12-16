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

export function Tasks() {
  return (
    <div style={{ width: 390, minHeight: 844, backgroundColor: C.bg, fontFamily: "Inter", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ padding: "12px 20px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 24, color: C.fg, fontWeight: 800 }}>My Tasks</div>
          <div style={{ fontSize: 13, color: C.mutedFg, marginTop: 2 }}>Emma · Complete tasks to earn money</div>
        </div>
        <div style={{ backgroundColor: C.choreMuted, borderRadius: 12, padding: "5px 12px" }}>
          <span style={{ fontSize: 13, color: C.chore, fontWeight: 700 }}>3 to-do</span>
        </div>
      </div>

      {/* Segment tabs */}
      <div style={{ padding: "0 16px 12px", display: "flex", gap: 0, backgroundColor: C.bg }}>
        <div style={{ flex: 1, display: "flex", backgroundColor: C.card, borderRadius: 14, border: `1.5px solid ${C.border}`, overflow: "hidden" }}>
          {["To-Do", "Waiting", "Done"].map((t, i) => (
            <div key={t} style={{
              flex: 1, padding: "8px 0", textAlign: "center",
              backgroundColor: i === 0 ? C.fg : "transparent",
              borderRadius: i === 0 ? 12 : 0,
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? "#fff" : C.mutedFg }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px" }}>

        {/* Earn summary */}
        <div style={{ backgroundColor: C.choreMuted, borderRadius: C.r, padding: "12px 16px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: C.chore, fontWeight: 600 }}>Potential earnings today</div>
            <div style={{ fontSize: 22, color: C.chore, fontWeight: 800 }}>$4.50</div>
          </div>
          <span style={{ fontSize: 32 }}>💰</span>
        </div>

        {/* Task cards */}
        {[
          { icon: "🐕", label: "Walk the Dog", reward: "$2.00", desc: "Take Buddy for a 20-min walk around the block", status: "todo" },
          { icon: "🧹", label: "Clean My Room", reward: "$1.50", desc: "Tidy up, make bed, put clothes away", status: "todo" },
          { icon: "🗑️", label: "Take Out Trash", reward: "$1.00", desc: "Bring bins to the curb before 8am", status: "todo" },
        ].map((task, i) => (
          <div key={i} style={{
            backgroundColor: C.card, borderRadius: C.r, padding: "16px", marginBottom: 12,
            border: `1.5px solid ${C.border}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: C.choreMuted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                {task.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, color: C.fg, fontWeight: 700 }}>{task.label}</div>
                <div style={{ fontSize: 12, color: C.mutedFg }}>{task.desc}</div>
              </div>
              <div style={{ backgroundColor: C.choreMuted, borderRadius: 10, padding: "5px 10px" }}>
                <span style={{ fontSize: 13, color: C.chore, fontWeight: 800 }}>{task.reward}</span>
              </div>
            </div>
            <div style={{ backgroundColor: C.chore, borderRadius: 12, padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontSize: 16 }}>📷</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Take Photo to Complete</span>
            </div>
          </div>
        ))}
      </div>

      <TabBar active="tasks" />
    </div>
  );
}
