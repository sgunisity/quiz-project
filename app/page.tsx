"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import QuizQuestion from "./components/QuizQuestion";
import QuizResults from "./components/QuizResults";

const QUIZ_URL = "https://quiz-project-three-rho.vercel.app";

const PERSONALITIES = {
  boldAdventurer: {
    name: "The Bold Adventurer",
    emoji: "☕",
    tagline: "Straight black, no apologies.",
    description:
      "You're fearless and direct. You don't need frills — you go straight for the strong stuff. Espresso or black drip coffee is your ride-or-die.",
  },
  sweetEnthusiast: {
    name: "The Sweet Enthusiast",
    emoji: "🍬",
    tagline: "Life's too short for bitter coffee.",
    description:
      "You love a little indulgence. Your coffee is basically dessert — and that's perfectly okay. Mochas, caramel lattes, and whipped cream are your love language.",
  },
  socialButterfly: {
    name: "The Social Butterfly",
    emoji: "🦋",
    tagline: "Coffee is better with company.",
    description:
      "For you, coffee is all about the experience. You're the one who suggests the coffee shop outing and stays three hours longer than planned. Flat whites and lattes fuel your conversations.",
  },
  artisanSnob: {
    name: "The Artisan Connoisseur",
    emoji: "🎨",
    tagline: "Single origin or nothing.",
    description:
      "You know your pour-overs from your AeroPresses. You've strong opinions about roast profiles and grind size. Coffee is your craft, and you take it seriously.",
  },
};

const QUESTIONS = [
  {
    question: "It's Monday morning. What's your coffee move?",
    options: [
      { emoji: "⚡", text: "Double espresso — I need to function immediately", personality: "boldAdventurer" },
      { emoji: "🍮", text: "A sweet caramel latte to ease into the day", personality: "sweetEnthusiast" },
      { emoji: "💬", text: "Grab a coffee with a coworker and catch up", personality: "socialButterfly" },
      { emoji: "⚖️", text: "Carefully brew a pour-over with freshly ground beans", personality: "artisanSnob" },
    ],
  },
  {
    question: "You walk into a new café. What do you do first?",
    options: [
      { emoji: "📋", text: "Ask for their strongest black coffee", personality: "boldAdventurer" },
      { emoji: "🧁", text: "Check if they have seasonal sweet drinks", personality: "sweetEnthusiast" },
      { emoji: "👀", text: "Scope out the best spot to sit and chat", personality: "socialButterfly" },
      { emoji: "🔍", text: "Ask about their beans and roasting process", personality: "artisanSnob" },
    ],
  },
  {
    question: "What's your ideal Saturday morning?",
    options: [
      { emoji: "🏃", text: "Early run, then a quick espresso before heading out", personality: "boldAdventurer" },
      { emoji: "🛋️", text: "Lazy morning with a sweet latte and pastry", personality: "sweetEnthusiast" },
      { emoji: "🫂", text: "Brunch with friends at a popular café", personality: "socialButterfly" },
      { emoji: "📚", text: "Reading about coffee origins while brewing a perfect cup", personality: "artisanSnob" },
    ],
  },
  {
    question: "Someone asks how you take your coffee. You say:",
    options: [
      { emoji: "🖤", text: "Black. Always black.", personality: "boldAdventurer" },
      { emoji: "🍯", text: "With lots of milk and a drizzle of caramel syrup!", personality: "sweetEnthusiast" },
      { emoji: "🥛", text: "Flat white — it's great for lingering over", personality: "socialButterfly" },
      { emoji: "🌍", text: "Depends on the origin — Ethiopian needs no additions", personality: "artisanSnob" },
    ],
  },
  {
    question: "Your coffee budget goes toward:",
    options: [
      { emoji: "💪", text: "A solid espresso machine for maximum efficiency", personality: "boldAdventurer" },
      { emoji: "🎀", text: "Fancy syrups, whipped cream, and seasonal flavors", personality: "sweetEnthusiast" },
      { emoji: "📍", text: "Trying every cool coffee shop in the city", personality: "socialButterfly" },
      { emoji: "🏆", text: "Premium single-origin beans from specialty roasters", personality: "artisanSnob" },
    ],
  },
  {
    question: "You describe coffee as:",
    options: [
      { emoji: "🔋", text: "Fuel. Pure and simple.", personality: "boldAdventurer" },
      { emoji: "🎉", text: "A little treat I look forward to every day", personality: "sweetEnthusiast" },
      { emoji: "🤝", text: "An excuse to connect with people I love", personality: "socialButterfly" },
      { emoji: "🎭", text: "An art form with infinite complexity to explore", personality: "artisanSnob" },
    ],
  },
];

const PERSONALITY_PREVIEWS = [
  { emoji: "☕", label: "Bold Adventurer" },
  { emoji: "🍬", label: "Sweet Enthusiast" },
  { emoji: "🦋", label: "Social Butterfly" },
  { emoji: "🎨", label: "Artisan Connoisseur" },
];

type Screen = "intro" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleAnswer = (personality: string) => {
    const newAnswers = [...answers, personality];
    if (currentQuestion < QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setAnswers(newAnswers);
      setScreen("results");
    }
  };

  const handleRetake = () => {
    setScreen("intro");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const scores = answers.reduce<Record<string, number>>((acc, key) => {
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="quiz-page">
      {screen === "intro" && (
        <div className="animate-in" style={{ width: "100%", maxWidth: "520px" }}>
          <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "88px",
                height: "88px",
                background: "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)",
                borderRadius: "50%",
                fontSize: "2.8rem",
                boxShadow: "0 4px 24px rgba(192,122,58,0.2), 0 0 0 8px rgba(192,122,58,0.08)",
                marginBottom: "1.25rem",
              }}
            >
              ☕
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "0.3rem 0.9rem",
                  background: "rgba(192,122,58,0.12)",
                  border: "1px solid rgba(192,122,58,0.25)",
                  borderRadius: "999px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                ✦ 6 Questions · 4 Coffee Types
              </span>
            </div>
            <h1 className="quiz-intro-title">
              What&apos;s Your Coffee<br />Personality?
            </h1>
            <p
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "1rem",
                color: "var(--muted)",
                lineHeight: 1.7,
                maxWidth: "360px",
                margin: "0 auto 1.75rem",
              }}
            >
              Answer 6 quick questions to discover which coffee perfectly matches your vibe.
            </p>
            <button className="start-btn" onClick={() => setScreen("quiz")}>
              Start Quiz <span style={{ fontSize: "1.1rem" }}>→</span>
            </button>
          </div>

          <div className="personality-grid">
            {PERSONALITY_PREVIEWS.map((p) => (
              <div
                key={p.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.7rem 0.9rem",
                  background: "var(--card)",
                  border: "1.5px solid var(--border)",
                  borderRadius: "12px",
                  fontSize: "0.85rem",
                  color: "var(--dark)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                <span style={{ fontSize: "1.2rem" }}>{p.emoji}</span>
                <span style={{ fontWeight: 500 }}>{p.label}</span>
              </div>
            ))}
          </div>

          {/* QR code */}
          <div
            style={{
              marginTop: "1rem",
              padding: "1.1rem 1.25rem",
              background: "var(--card)",
              border: "1.5px solid var(--border)",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              gap: "1.1rem",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "6px",
                borderRadius: "10px",
                lineHeight: 0,
                flexShrink: 0,
              }}
            >
              <QRCodeSVG
                value={QUIZ_URL}
                size={72}
                fgColor="#3d2c1e"
                bgColor="#ffffff"
              />
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--dark)",
                  marginBottom: "0.2rem",
                }}
              >
                Share this quiz
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted)",
                  lineHeight: 1.5,
                }}
              >
                Scan with your phone&apos;s camera
              </p>
            </div>
          </div>
        </div>
      )}

      {screen === "quiz" && (
        <QuizQuestion
          key={currentQuestion}
          question={QUESTIONS[currentQuestion].question}
          options={QUESTIONS[currentQuestion].options}
          onAnswer={handleAnswer}
          questionNumber={currentQuestion + 1}
          totalQuestions={QUESTIONS.length}
        />
      )}

      {screen === "results" && (
        <QuizResults
          scores={scores}
          personalities={PERSONALITIES}
          totalQuestions={QUESTIONS.length}
          onRetake={handleRetake}
        />
      )}

      <p
        style={{
          marginTop: "1.5rem",
          fontSize: "0.78rem",
          color: "var(--muted)",
          opacity: 0.6,
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      >
        No data collected · 100% client-side
      </p>
    </div>
  );
}
