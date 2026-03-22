import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Layers, MessageSquare, Target, Plus, ChevronLeft, ChevronRight,
  RotateCcw, Check, X, Send, BookOpen
} from "lucide-react";

type Tab = "flashcards" | "quiz" | "chat";

// Sample flashcard data
const sampleCards = [
  { front: "What is mitochondria?", back: "The powerhouse of the cell — it generates most of the cell's supply of ATP, used as chemical energy." },
  { front: "Define photosynthesis", back: "The process by which green plants convert sunlight, water, and CO₂ into glucose and oxygen." },
  { front: "What is the Krebs cycle?", back: "A series of chemical reactions in the mitochondrial matrix that generates electron carriers and GTP from acetyl-CoA." },
  { front: "What is osmosis?", back: "The movement of water molecules through a selectively permeable membrane from a region of lower solute concentration to higher solute concentration." },
];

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

const FlashcardsView = () => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = sampleCards[index];
  const next = () => { setIndex((i) => Math.min(i + 1, sampleCards.length - 1)); setFlipped(false); };
  const prev = () => { setIndex((i) => Math.max(i - 1, 0)); setFlipped(false); };

  return (
    <div className="flex flex-col items-center gap-8 py-8">
      <div className="text-sm text-muted-foreground">
        Card {index + 1} of {sampleCards.length}
      </div>

      <button
        onClick={() => setFlipped(!flipped)}
        className="w-full max-w-lg aspect-[3/2] perspective-1000"
      >
        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
          {/* Front */}
          <div className="absolute inset-0 bg-card border border-border rounded-2xl shadow-lg p-8 flex flex-col items-center justify-center backface-hidden">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Question</div>
            <p className="text-xl font-display text-center leading-snug">{card.front}</p>
            <div className="mt-6 text-xs text-muted-foreground">Tap to reveal</div>
          </div>
          {/* Back */}
          <div className="absolute inset-0 bg-primary/5 border border-primary/20 rounded-2xl shadow-lg p-8 flex flex-col items-center justify-center backface-hidden [transform:rotateY(180deg)]">
            <div className="text-xs uppercase tracking-wider text-primary mb-4">Answer</div>
            <p className="text-lg text-center leading-relaxed">{card.back}</p>
          </div>
        </div>
      </button>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={prev} disabled={index === 0}>
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => setFlipped(false)}>
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={next} disabled={index === sampleCards.length - 1}>
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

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

const ChatView = () => {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm your AI study buddy. Ask me anything about your subjects, and I'll help you understand it better. Try asking me to explain a concept or quiz you on a topic!" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setInput("");
    // Simulated AI response
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: `Great question about "${userMsg}"! This is a demo response. Connect an AI backend to get real, personalized explanations for any study topic.`,
        },
      ]);
    }, 800);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex-1 overflow-y-auto space-y-4 py-4 px-1">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-reveal-up`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-secondary text-secondary-foreground rounded-bl-md"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask anything about your studies..."
            className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button size="icon" onClick={send} disabled={!input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const tabs: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: Target },
  { id: "chat", label: "AI Chat", icon: MessageSquare },
];

const Study = () => {
  const [activeTab, setActiveTab] = useState<Tab>("flashcards");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-6 py-8">
        {/* Subject header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display">Biology 101</h1>
              <p className="text-sm text-muted-foreground">Cell Biology · 32 cards · 3 quizzes</p>
            </div>
          </div>
          <Button variant="outline" size="default">
            <Plus className="w-4 h-4 mr-2" />
            Add Content
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted rounded-xl p-1 mb-8 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "flashcards" && <FlashcardsView />}
        {activeTab === "quiz" && <QuizView />}
        {activeTab === "chat" && <ChatView />}
      </div>
    </div>
  );
};

export default Study;
