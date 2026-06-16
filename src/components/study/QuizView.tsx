import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Target, Check, X, Sparkles, Loader2 } from "lucide-react";
import { useCountdown } from "@/hooks/use-countdown";
import CountdownTimer from "@/components/CountdownTimer";

const QUIZ_SECONDS = 30;

type Question = { question: string; options: string[]; correct: number };

const QuizView = () => {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentTopic, setCurrentTopic] = useState("");

  const generate = async () => {
    if (!topic.trim() || loading) return;
    setLoading(true);
    try {
      const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-study`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ topic: topic.trim(), type: "quiz" }),
      });
      if (!resp.ok) throw new Error("Failed to generate");
      const data = await resp.json();
      if (data.questions?.length) {
        setQuestions(data.questions);
        setCurrent(0);
        setSelected(null);
        setScore(0);
        setFinished(false);
        setCurrentTopic(topic.trim());
      }
    } catch {
      // Could show toast
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setQuestions([]);
    setTopic("");
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (!questions.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16">
        <Sparkles className="w-12 h-12 text-primary" />
        <h3 className="text-2xl font-display text-center">Generate a Quiz</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Enter any topic and AI will create a quiz to test your knowledge.
        </p>
        <div className="flex gap-2 w-full max-w-md">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generate()}
            placeholder="e.g. French Revolution, Organic Chemistry..."
            className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button onClick={generate} disabled={!topic.trim() || loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate"}
          </Button>
        </div>
      </div>
    );
  }

  const nextQ = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const { timeLeft, formatted, restart } = useCountdown(QUIZ_SECONDS, () => {
    if (selected === null) nextQ();
  });

  useEffect(() => {
    if (questions.length > 0 && !finished) restart(QUIZ_SECONDS);
  }, [current, questions.length, finished]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === questions[current].correct) setScore((s) => s + 1);
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Target className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-3xl font-display">Quiz Complete!</h3>
        <p className="text-sm text-muted-foreground">{currentTopic}</p>
        <p className="text-lg text-muted-foreground">
          You scored <span className="font-bold text-foreground">{score}/{questions.length}</span>
        </p>
        <div className="flex gap-3">
          <Button onClick={() => { setCurrent(0); setSelected(null); setScore(0); setFinished(false); }}>
            Try Again
          </Button>
          <Button variant="outline" onClick={reset}>
            New Topic
          </Button>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="max-w-lg mx-auto py-8 space-y-6">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{currentTopic}</span>
          <span>Q{current + 1}/{questions.length}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Score: {score}</span>
          <CountdownTimer timeLeft={timeLeft} total={QUIZ_SECONDS} formatted={formatted} />
        </div>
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
            {current < questions.length - 1 ? "Next Question" : "See Results"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default QuizView;
