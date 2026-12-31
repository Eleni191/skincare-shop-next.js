"use client";
import { useState } from "react";
import Link from "next/link";
type SkinType = "oily" | "dry" | "combination" | "normal" | "sensitive";

type Option = {
  label: string;
  value: SkinType;
};

type Question = {
  key: string;
  text: string;
  options: Option[];
};

const questions: Question[] = [
  {
    key: "midday_feel",
    text: "How does your skin usually look and feel by midday?",
    options: [
      { label: "Shiny all over", value: "oily" },
      { label: "Dry, tight, or flaky", value: "dry" },
      { label: "Oily in some areas and dry in others", value: "combination" },
      { label: "Comfortable and balanced", value: "normal" },
      { label: "Easily irritated or red", value: "sensitive" },
    ],
  },
  {
    key: "after_wash",
    text: "After washing your face, how does it feel?",
    options: [
      { label: "Tight and dry", value: "dry" },
      { label: "Comfortable", value: "normal" },
      { label: "Oily again quickly", value: "oily" },
      { label: "Some areas oily, some dry", value: "combination" },
      { label: "Stings or turns red", value: "sensitive" },
    ],
  },
  {
    key: "shine_frequency",
    text: "How does your skin change when the weather gets hot?",
    options: [
      { label: "Becomes very shiny and oily", value: "oily" },
      { label: "Turns oily in some areas and dry in others", value: "combination" },
      { label: "Feels even drier and tighter", value: "dry" },
      { label: "Feels mostly fine", value: "normal" },
    ],
  },
  {
    key: "flaky_patches",
    text: "How does your skin feel on most days?",
    options: [
      { label: "Dry or flaky patches", value: "dry" },
      { label: "Oily in some areas, dry in others", value: "combination" },
      { label: "Smooth and balanced", value: "normal" },
      { label: "Oily all over", value: "oily" },
    ],
  },
  {
    key: "reaction_to_products",
    text: "How does your skin react to new products?",
    options: [
      { label: "Often irritated or red", value: "sensitive" },
      { label: "Sometimes", value: "combination" },
      { label: "Rarely", value: "normal" },
      { label: "Almost never", value: "oily" },
    ],
  },
  {
    key: "pore_visibility",
    text: "How visible are your pores?",
    options: [
      { label: "Large all over", value: "oily" },
      { label: "Large in some areas only", value: "combination" },
      { label: "Small", value: "dry" },
      { label: "I don't notice them", value: "normal" },
    ],
  },
];

const skinTypeDescriptions: Record<SkinType, string> = {
  oily: "Your skin tends to produce excess oil, especially by midday.",
  dry: "Your skin tends to feel tight and may flake or feel rough.",
  combination: "Your skin is oily in some areas while other areas feel dry or normal.",
  normal: "Your skin is generally balanced — neither too oily nor too dry.",
  sensitive: "Your skin reacts easily to new products, heat, or friction.",
};

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, SkinType>>({});
  const [result, setResult] = useState<SkinType | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
 const totalQuestions = questions.length;

  const handleSelect = (questionKey: string, value: SkinType) => {
    const updatedAnswers = { ...answers, [questionKey]: value };
    setAnswers(updatedAnswers);

    if (step < totalQuestions) {
      setStep(step + 1);
    } else {
      submitAnswers(updatedAnswers);
    }
  };

  const submitAnswers = async (finalAnswers: Record<string, SkinType>) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("https://skinova-backend-pqep.onrender.com/api/v1/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(finalAnswers),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      setResult(data.skin_type as SkinType);
      setStep(totalQuestions + 1);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
    setError(null);
  };

  if (step === 0) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center bg-[#E8EBDD] ">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-md w-full text-center">
         < p className="t text-[#899477] mb-4">SKINOVA</p>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#454B3B] ">
            Find Your Skin Type
          </h1>
          <div className="w-12 h-0.5 bg-[#899477] mx-auto mb-6" />
          <p className="text-sm text-gray-600 mb-8">
            Answer 6 quick questions, and we'll match you with products suited to your skin.
          </p>
          <button
            onClick={() => setStep(1)}
            className="w-full bg-[#454B3B] text-white py-3 rounded-lg font-semibold hover:bg-[#68715B] transition-colors"
          >
            Start the Quiz
          </button>
          <p className="text-[11px] text-gray-400 mt-6">
             This is a product suggestion, not a medical diagnosis.
          </p>
        </div>
      </main>
    );
  }

  if (step >= 1 && step <= totalQuestions) {
    const question = questions[step - 1];
    const progress = (step / totalQuestions) * 100;

    return (
      <main className="min-h-[80vh] flex flex-col justify-center bg-white px-4 py-12">
        <div className="max-w-lg mx-auto w-full">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={handleBack}
              className={`text-sm text-gray-400 hover:text-[#454B3B] transition-colors ${
                step === 1 ? "invisible" : ""
              }`}
            >
              ← Back
            </button>
            <span className="text-xs text-gray-400">
              Question {step} of {totalQuestions}
            </span>
          </div>

          <div className="w-full h-1 bg-[#E8EBDD] rounded-full mb-10 overflow-hidden">
            <div
              className="h-full bg-[#454B3B] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#454B3B] mb-8">
            {question.text}
          </h2>

          <div className="flex flex-col gap-3">
            {question.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(question.key, opt.value)}
                disabled={submitting}
                className="w-full text-left px-5 py-4 rounded-lg border border-gray-200 bg-white text-[#454B3B] font-medium hover:border-[#454B3B] hover:bg-[#F7F7F2] transition-colors disabled:opacity-50"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {submitting && (
            <p className="text-xs text-gray-400 mt-4 text-center">Finding your match…</p>
          )}
        </div>
      </main>
    );
  }

  const finalType = result ?? "normal";

  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-[#E8EBDD] px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-md w-full text-center">
        <p className="text-xs tracking-[0.2em] text-[#899477] uppercase mb-4">Skinova</p>
        <p className="text-sm text-gray-500 mb-2">Your skin type is</p>
        <div className="inline-block bg-[#454B3B] text-white px-6 py-2 rounded-full text-lg font-bold tracking-wider uppercase mb-4">
          {finalType}
        </div>
        <p className="text-sm text-gray-600 mb-8">{skinTypeDescriptions[finalType]}</p>

        {error && <p className="text-xs text-orange-500 mb-4">{error}</p>}

        <Link
          href={`/products?skin_type=${finalType}`}
          className="block w-full bg-[#454B3B] text-white py-3 rounded-lg font-semibold hover:bg-[#68715B] transition-colors mb-3"
        >
          See Recommended Products
        </Link>
        <button
          onClick={resetQuiz}
          className="text-sm text-[#899477] hover:text-[#454B3B] underline"
        >
          Take quiz
        </button>
        <p className="text-[11px] text-gray-400 mt-6">
           Based on your answers, not a medical assessment.
        </p>
      </div>
    </main>
  );
}