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

const lessons = [
  { icon: "💵", title: "What is Money?", category: "Basics", reward: "$1.00", mins: 3, done: true, ai: false },
  { icon: "🏦", title: "Smart Saving", category: "Habits", reward: "$1.25", mins: 4, done: true, ai: false },
  { icon: "📊", title: "Budgeting Basics", category: "Basics", reward: "$0.75", mins: 5, done: false, ai: false },
  { icon: "🤖", title: "Investing for Kids", category: "Basics", reward: "$1.50", mins: 6, done: false, ai: true },
  { icon: "🛒", title: "Needs vs Wants", category: "Planning", reward: "$1.00", mins: 3, done: false, ai: false },
  { icon: "💳", title: "Understanding Credit", category: "Planning", reward: "$0.75", mins: 6, done: false, ai: false },
];

const categories = ["All", "AI", "Basics", "Habits", "Planning"];

export function Learn() {
  return (
    <div style={{ width: 390, minHeight: 844, backgroundColor: C.bg, fontFamily: "Inter", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <StatusBar />

      {/* Header */}
      <div style={{ padding: "12px 20px 8px" }}>
        <div style={{ fontSize: 24, color: C.fg, fontWeight: 800 }}>Learn</div>
        <div style={{ fontSize: 13, color: C.mutedFg, marginTop: 2 }}>Finance lessons for your kids</div>
      </div>

      {/* Child selector */}
      <div style={{ paddingLeft: 16, paddingRight: 16, marginBottom: 10, display: "flex", gap: 8 }}>
        <div style={{ backgroundColor: C.card, borderRadius: 14, padding: "8px 14px", border: `2px solid ${C.primary}`, display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: "#10B981", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 12 }}>E</span>
          </div>
          <div>
            <div style={{ fontSize: 12, color: C.fg, fontWeight: 700 }}>Emma</div>
            <div style={{ fontSize: 10, color: C.mutedFg }}>Level 3</div>
          </div>
        </div>
        <div style={{ backgroundColor: C.card, borderRadius: 14, padding: "8px 14px", border: `1.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: "#F59E0B", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 12 }}>J</span>
          </div>
          <div>
            <div style={{ fontSize: 12, color: C.fg, fontWeight: 700 }}>Jack</div>
            <div style={{ fontSize: 10, color: C.mutedFg }}>Level 1</div>
          </div>
        </div>
      </div>

      {/* Generate AI button */}
      <div style={{ paddingLeft: 16, paddingRight: 16, marginBottom: 12 }}>
        <div style={{ backgroundColor: "#1A1040", borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.achievement, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 18 }}>✨</span>
            </div>
            <div>
              <div style={{ fontSize: 13, color: "#fff", fontWeight: 700 }}>Generate for Emma</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Level 3 · 2 AI credits left today</div>
            </div>
          </div>
          <div style={{ backgroundColor: C.primary, borderRadius: 10, padding: "7px 14px" }}>
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>Generate</span>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ paddingLeft: 16, marginBottom: 12, display: "flex", gap: 8, overflowX: "auto" }}>
        {categories.map((cat, i) => (
          <div key={cat} style={{
            backgroundColor: i === 0 ? C.fg : C.card,
            color: i === 0 ? "#fff" : C.mutedFg,
            borderRadius: 20, padding: "6px 14px",
            fontSize: 13, fontWeight: i === 0 ? 700 : 500,
            border: `1.5px solid ${i === 0 ? C.fg : C.border}`,
            whiteSpace: "nowrap"
          }}>{cat}</div>
        ))}
      </div>

      {/* Lesson list */}
      <div style={{ flex: 1, overflowY: "auto", paddingLeft: 16, paddingRight: 16 }}>
        {lessons.map((l, i) => (
          <div key={i} style={{
            backgroundColor: C.card, borderRadius: C.r, padding: "13px 14px",
            marginBottom: 10, border: `1.5px solid ${C.border}`,
            display: "flex", alignItems: "center", gap: 12, opacity: l.done ? 0.6 : 1,
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: l.done ? C.lessonMuted : C.muted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
              {l.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                <span style={{ fontSize: 14, color: C.fg, fontWeight: 600 }}>{l.title}</span>
                {l.ai && <div style={{ backgroundColor: C.achievementMuted, borderRadius: 6, padding: "1px 6px" }}><span style={{ fontSize: 10, color: C.achievement, fontWeight: 700 }}>AI</span></div>}
              </div>
              <div style={{ fontSize: 11, color: C.mutedFg }}>{l.category} · {l.mins} min · Earn {l.reward}</div>
            </div>
            {l.done
              ? <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.lesson, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: "#fff", fontSize: 13 }}>✓</span></div>
              : <span style={{ color: C.mutedFg, fontSize: 18 }}>›</span>
            }
          </div>
        ))}
      </div>

      <TabBar active="learn" />
    </div>
  );
}
