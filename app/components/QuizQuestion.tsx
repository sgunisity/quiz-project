"use client";

interface Option {
  emoji: string;
  text: string;
  personality: string;
}

interface QuizQuestionProps {
  question: string;
  options: Option[];
  onAnswer: (personality: string) => void;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuizQuestion({
  question,
  options,
  onAnswer,
  questionNumber,
  totalQuestions,
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100;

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
      {/* Progress bar */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "6px",
            fontSize: "0.8rem",
            color: "var(--accent)",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          <span>Question {questionNumber} of {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div
          style={{
            height: "6px",
            background: "var(--border)",
            borderRadius: "999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "var(--accent)",
              borderRadius: "999px",
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      {/* Question */}
      <h2
        style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "1.35rem",
          fontWeight: 600,
          color: "var(--dark)",
          marginBottom: "1.5rem",
          lineHeight: 1.4,
        }}
      >
        {question}
      </h2>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {options.map((option) => (
          <button
            key={option.personality}
            onClick={() => onAnswer(option.personality)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              padding: "0.9rem 1.1rem",
              background: "var(--bg)",
              border: "1.5px solid var(--border)",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.95rem",
              color: "var(--dark)",
              transition: "all 0.18s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--accent)";
              el.style.background = "#fdf3e7";
              el.style.transform = "translateY(-1px)";
              el.style.boxShadow = "0 4px 12px rgba(192,122,58,0.15)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--border)";
              el.style.background = "var(--bg)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <span style={{ fontSize: "1.5rem", lineHeight: 1 }}>{option.emoji}</span>
            <span>{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
