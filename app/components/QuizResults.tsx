"use client";

interface Personality {
  name: string;
  emoji: string;
  tagline: string;
  description: string;
}

interface QuizResultsProps {
  scores: Record<string, number>;
  personalities: Record<string, Personality>;
  totalQuestions: number;
  onRetake: () => void;
}

export default function QuizResults({
  scores,
  personalities,
  totalQuestions,
  onRetake,
}: QuizResultsProps) {
  const entries = Object.entries(personalities).map(([key, p]) => ({
    key,
    ...p,
    count: scores[key] || 0,
    percentage: Math.round(((scores[key] || 0) / totalQuestions) * 100),
  }));

  const sorted = [...entries].sort((a, b) => b.percentage - a.percentage);
  const top = sorted[0];

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1.5px solid var(--border)",
        borderRadius: "20px",
        boxShadow: "0 8px 32px rgba(61,44,30,0.12)",
        padding: "2rem",
        width: "100%",
        maxWidth: "540px",
      }}
    >
      {/* Top result */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>{top.emoji}</div>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.85rem",
            color: "var(--accent)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: "0.4rem",
          }}
        >
          You are...
        </p>
        <h2
          style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "var(--dark)",
            marginBottom: "0.4rem",
          }}
        >
          {top.name}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "1rem",
            color: "var(--accent)",
            fontStyle: "italic",
            marginBottom: "0.75rem",
          }}
        >
          {top.tagline}
        </p>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.92rem",
            color: "var(--dark)",
            lineHeight: 1.6,
            opacity: 0.85,
          }}
        >
          {top.description}
        </p>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid var(--border)", marginBottom: "1.5rem" }} />

      {/* All results as percentage bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.75rem" }}>
        {sorted.map((p) => (
          <div key={p.key}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.88rem",
                color: "var(--dark)",
              }}
            >
              <span>
                {p.emoji} {p.name}
              </span>
              <span style={{ color: "var(--accent)", fontWeight: 600 }}>{p.percentage}%</span>
            </div>
            <div
              style={{
                height: "8px",
                background: "var(--border)",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${p.percentage}%`,
                  background:
                    p.key === top.key
                      ? "var(--accent)"
                      : "rgba(192,122,58,0.4)",
                  borderRadius: "999px",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Retake button */}
      <button
        onClick={onRetake}
        style={{
          width: "100%",
          padding: "0.85rem",
          background: "var(--accent)",
          color: "#fff",
          border: "none",
          borderRadius: "12px",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontSize: "1rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "opacity 0.18s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Retake Quiz
      </button>
    </div>
  );
}
