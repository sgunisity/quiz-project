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
  return (
    <div
      className="animate-in"
      style={{
        background: "var(--card)",
        border: "1.5px solid var(--border)",
        borderRadius: "20px",
        boxShadow: "0 8px 40px rgba(61,44,30,0.1), 0 1px 0 rgba(255,255,255,0.8) inset",
        padding: "2rem 2rem 2.25rem",
        width: "100%",
        maxWidth: "540px",
      }}
    >
      {/* Progress dots + bar */}
      <div style={{ marginBottom: "1.75rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--accent)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Question {questionNumber} of {totalQuestions}
          </span>
          <div style={{ display: "flex", gap: "5px" }}>
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: i < questionNumber ? "20px" : "7px",
                  height: "7px",
                  borderRadius: "999px",
                  background: i < questionNumber ? "var(--accent)" : "var(--border)",
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
        <div
          style={{
            height: "4px",
            background: "var(--border)",
            borderRadius: "999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${(questionNumber / totalQuestions) * 100}%`,
              background: "linear-gradient(90deg, #d4924a, #c07a3a)",
              borderRadius: "999px",
              transition: "width 0.4s cubic-bezier(0.34,1.1,0.64,1)",
            }}
          />
        </div>
      </div>

      {/* Question */}
      <h2
        style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "1.3rem",
          fontWeight: 600,
          color: "var(--dark)",
          marginBottom: "1.4rem",
          lineHeight: 1.45,
        }}
      >
        {question}
      </h2>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {options.map((option, i) => (
          <button
            key={option.personality}
            className="option-btn"
            onClick={() => onAnswer(option.personality)}
            style={{ animationDelay: `${i * 0.06}s` } as React.CSSProperties}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                minWidth: "40px",
                background: "var(--accent-light)",
                borderRadius: "10px",
                fontSize: "1.35rem",
              }}
            >
              {option.emoji}
            </span>
            <span style={{ lineHeight: 1.4 }}>{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
