import React from "react";

const AboutPage = () => {
  const features = [
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      title: "View All Projects",
      desc: "See every project and its current status in one unified view.",
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
        </svg>
      ),
      title: "Color-Coded Status",
      desc: "Instantly understand progress with intuitive color indicators.",
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
        </svg>
      ),
      title: "Clean Interface",
      desc: "Responsive design built for clarity using Tailwind CSS.",
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: "Lightweight",
      desc: "Frontend-only, simple, and fast with no unnecessary complexity.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* HERO */}
      <div
        style={{
          background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%)",
          padding: "72px 24px 80px",
          textAlign: "center",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", background: "rgba(255,255,255,0.05)", top: -100, right: -60, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", background: "rgba(255,255,255,0.05)", bottom: -70, left: -50, pointerEvents: "none" }} />

        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.15 }}>
          About Project Record System
        </h1>
        <p style={{ fontSize: "1.05rem", maxWidth: 540, margin: "0 auto 28px", opacity: 0.88, lineHeight: 1.75, fontWeight: 300 }}>
          Designed to ensure <strong style={{ fontWeight: 700 }}>transparency</strong> and easy tracking of projects.
          View statuses at a glance, add new projects, and monitor progress — all in one place.
        </p>
        <button style={{
          background: "#fff", color: "#2563eb",
          fontWeight: 700, fontSize: "0.9rem",
          padding: "12px 32px", border: "none", borderRadius: 8, cursor: "pointer",
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        }}>
          Learn More
        </button>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, maxWidth: 1100, width: "100%", margin: "0 auto", padding: "52px 24px 64px", display: "flex", flexDirection: "column", gap: 40 }}>

        {/* FEATURE CARDS */}
        <div>
          <p style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#2563eb", marginBottom: 20, textAlign: "center" }}>
            Core Features
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {features.map((f) => (
              <div key={f.title} style={{
                background: "#fff", borderRadius: 12, padding: "24px 20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(37,99,235,0.05)",
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: "#eff6ff", color: "#2563eb",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
                }}>
                  {f.icon}
                </div>
                <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#1e293b", marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: "0.83rem", color: "#64748b", lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* PURPOSE + WHY IT MATTERS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          <div style={{
            background: "#fff", borderRadius: 12, padding: "28px 24px",
            border: "1px solid #e2e8f0", borderLeft: "4px solid #2563eb",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}>
            <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#2563eb", marginBottom: 10 }}>Purpose</div>
            <p style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.75 }}>
              To make project management <strong style={{ color: "#1e293b" }}>more transparent and accessible</strong>,
              helping teams and stakeholders quickly understand project progress.
            </p>
          </div>

          <div style={{
            background: "#2563eb", borderRadius: 12, padding: "28px 24px",
            boxShadow: "0 4px 16px rgba(37,99,235,0.25)",
          }}>
            <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginBottom: 10 }}>Why It Matters</div>
            <p style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.9)", lineHeight: 1.75 }}>
              Every barangay project affects the community. This system ensures
              residents and officials have <strong style={{ color: "#fff" }}>real-time visibility</strong> into what's
              being done, and when.
            </p>
          </div>
        </div>

        {/* STATS ROW */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
          {[
            { value: "100%", label: "Transparent" },
            { value: "Real-time", label: "Status Updates" },
            { value: "Easy", label: "To Use" },
            { value: "Free", label: "For All Residents" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "#fff", borderRadius: 12, padding: "24px 16px", textAlign: "center",
              border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: "1.7rem", fontWeight: 800, color: "#2563eb", marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: "0.8rem", color: "#94a3b8", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AboutPage;