import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Target, Check, X } from "lucide-react";

const sampleQuiz = [
  {
    question: "Which organelle is responsible for protein synthesis?",
    options: ["Ribosome", "Golgi apparatus", "Lysosome", "Nucleus"],
    correct: 0,
  },
  {
    question: "What molecule carries genetic information?",
    options: ["RNA", "ATP", "DNA", "Protein"],
    correct: 2,
  },
  {
    question: "Which process breaks down glucose to produce ATP?",
    options: ["Photosynthesis", "Cellular respiration", "Fermentation", "Osmosis"],
    correct: 1,
  },
];

const QuizView = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = sampleQuiz[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) setScore((s) => s + 1);
  };

  const nextQ = () => {
    if (current < sampleQuiz.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Target className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-3xl font-display">Quiz Complete!</h3>
        <p className="text-lg text-muted-foreground">
          You scored <span className="font-bold text-foreground">{score}/{sampleQuiz.length}</span>
        </p>
        <Button onClick={() => { setCurrent(0); setSelected(null); setScore(0); setFinished(false); }}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto py-8 space-y-6">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>Question {current + 1} of {sampleQuiz.length}</span>
        <span>Score: {score}</span>
      </div>

      <h3 className="text-xl font-display leading-snug">{q.question}</h3>

      <div className="space-y-3">
        {q.options.map((opt, i) => {
          let cls = "border border-border bg-card hover:bg-secondary";
          if (selected !== null) {
            if (i === q.correct) cls = "border-primary bg-primary/10";
            else if (i === selected) cls = "border-destructive bg-destructive/10";
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${cls} ${selected !== null ? "pointer-events-none" : "active:scale-[0.98]"}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-medium">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
                {selected !== null && i === q.correct && <Check className="w-5 h-5 text-primary ml-auto" />}
                {selected === i && i !== q.correct && <X className="w-5 h-5 text-destructive ml-auto" />}
              </div>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="flex justify-end animate-reveal-up">
          <Button onClick={nextQ}>
            {current < sampleQuiz.length - 1 ? "Next Question" : "See Results"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default QuizView;
