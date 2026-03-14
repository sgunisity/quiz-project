"use client";

import { useState } from "react";
import QuizQuestion from "./components/QuizQuestion";
import QuizResults from "./components/QuizResults";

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
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
      }}
    >
      {screen === "intro" && (
        <div
          style={{
            background: "var(--card)",
            border: "1.5px solid var(--border)",
            borderRadius: "20px",
            boxShadow: "0 8px 32px rgba(61,44,30,0.12)",
            padding: "3rem 2.5rem",
            width: "100%",
            maxWidth: "540px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>☕</div>
          <h1
            style={{
              fontFamily: "var(--font-lora), serif",
              fontSize: "2rem",
              fontWeight: 700,
              color: "var(--dark)",
              marginBottom: "1rem",
              lineHeight: 1.3,
            }}
          >
            What's Your Coffee Personality?
          </h1>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "1rem",
              color: "var(--dark)",
              opacity: 0.75,
              lineHeight: 1.7,
              marginBottom: "2rem",
            }}
          >
            Answer 6 quick questions to discover which coffee matches your unique personality — from bold espresso to artisan pour-over.
          </p>
          <button
            onClick={() => setScreen("quiz")}
            style={{
              padding: "0.85rem 2.5rem",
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
            Start Quiz
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <QuizQuestion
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
    </div>
  );
}
