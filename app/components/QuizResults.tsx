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
      className="animate-in"
      style={{
        width: "100%",
        maxWidth: "540px",
      }}
    >
      {/* Hero result card */}
      <div
        style={{
          background: "linear-gradient(135deg, #c07a3a 0%, #a0612a 100%)",
          borderRadius: "20px",
          padding: "2.25rem 2rem",
          textAlign: "center",
          marginBottom: "0.75rem",
          boxShadow: "0 12px 40px rgba(192,122,58,0.35)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-30px",
            right: "-30px",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20px",
            left: "-20px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
          }}
        />

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
            background: "rgba(255,255,255,0.18)",
            borderRadius: "50%",
            fontSize: "2.4rem",
            marginBottom: "1rem",
          }}
        >
          {top.emoji}
        </div>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "rgba(255,255,255,0.75)",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            marginBottom: "0.4rem",
          }}
        >
          Your coffee personality is
        </p>
        <h2
          style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.9rem",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "0.35rem",
            lineHeight: 1.2,
          }}
        >
          {top.name}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.95rem",
            color: "rgba(255,255,255,0.85)",
            fontStyle: "italic",
            marginBottom: "1rem",
          }}
        >
          &ldquo;{top.tagline}&rdquo;
        </p>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.88rem",
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.65,
            maxWidth: "380px",
            margin: "0 auto",
          }}
        >
          {top.description}
        </p>
      </div>

      {/* Breakdown card */}
      <div
        style={{
          background: "var(--card)",
          border: "1.5px solid var(--border)",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(61,44,30,0.07)",
          padding: "1.75rem 2rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.78rem",
            fontWeight: 700,
            color: "var(--muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "1.25rem",
          }}
        >
          Full breakdown
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", marginBottom: "1.75rem" }}>
          {sorted.map((p, i) => (
            <div key={p.key}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "0.88rem",
                    color: "var(--dark)",
                    fontWeight: i === 0 ? 600 : 400,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  {p.emoji} {p.name}
                  {i === 0 && (
                    <span
                      style={{
                        fontSize: "0.7rem",
                        background: "var(--accent)",
                        color: "#fff",
                        borderRadius: "999px",
                        padding: "1px 7px",
                        fontWeight: 600,
                      }}
                    >
                      Top
                    </span>
                  )}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    color: i === 0 ? "var(--accent)" : "var(--muted)",
                  }}
                >
                  {p.percentage}%
                </span>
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
                  className="bar-fill"
                  style={{
                    height: "100%",
                    width: `${p.percentage}%`,
                    background:
                      i === 0
                        ? "linear-gradient(90deg, #d4924a, #c07a3a)"
                        : "rgba(192,122,58,0.3)",
                    borderRadius: "999px",
                    animationDelay: `${i * 0.1 + 0.2}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <button className="retake-btn" onClick={onRetake}>
          ↺ Retake Quiz
        </button>
      </div>
    </div>
  );
}
