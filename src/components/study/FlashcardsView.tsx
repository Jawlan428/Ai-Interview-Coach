import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles, Loader2 } from "lucide-react";
import { useCountdown } from "@/hooks/use-countdown";
import CountdownTimer from "@/components/CountdownTimer";

const CARD_SECONDS = 15;

type Card = { front: string; back: string };

const FlashcardsView = () => {
  const [topic, setTopic] = useState("");
  const [cards, setCards] = useState<Card[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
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
        body: JSON.stringify({ topic: topic.trim(), type: "flashcards" }),
      });
      if (!resp.ok) throw new Error("Failed to generate");
      const data = await resp.json();
      if (data.cards?.length) {
        setCards(data.cards);
        setIndex(0);
        setFlipped(false);
        setCurrentTopic(topic.trim());
      }
    } catch {
      // Could show toast here
    } finally {
      setLoading(false);
    }
  };

  if (!cards.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16">
        <Sparkles className="w-12 h-12 text-primary" />
        <h3 className="text-2xl font-display text-center">Generate Flashcards</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Enter any topic and AI will create study flashcards for you.
        </p>
        <div className="flex gap-2 w-full max-w-md">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generate()}
            placeholder="e.g. World War II, Calculus, Python..."
            className="flex-1 bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button onClick={generate} disabled={!topic.trim() || loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate"}
          </Button>
        </div>
      </div>
    );
  }

  const card = cards[index];
  const next = () => { setIndex((i) => Math.min(i + 1, cards.length - 1)); setFlipped(false); };
  const prev = () => { setIndex((i) => Math.max(i - 1, 0)); setFlipped(false); };

  const { timeLeft, formatted, restart, reset } = useCountdown(CARD_SECONDS, () => setFlipped(true));

  useEffect(() => {
    if (cards.length > 0 && !flipped) restart(CARD_SECONDS);
  }, [index, cards.length]);

  useEffect(() => {
    if (flipped) reset(CARD_SECONDS);
  }, [flipped]);

  return (
    <div className="flex flex-col items-center gap-8 py-8">
      <div className="flex items-center justify-between w-full max-w-lg">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{currentTopic}</span>
          <span className="text-sm text-muted-foreground">Card {index + 1} of {cards.length}</span>
        </div>
        {!flipped && <CountdownTimer timeLeft={timeLeft} total={CARD_SECONDS} formatted={formatted} />}
      </div>

      <button
        onClick={() => setFlipped(!flipped)}
        className="w-full max-w-lg aspect-[3/2] perspective-1000"
      >
        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
          <div className="absolute inset-0 bg-card border border-border rounded-2xl shadow-lg p-8 flex flex-col items-center justify-center backface-hidden">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Question</div>
            <p className="text-xl font-display text-center leading-snug">{card.front}</p>
            <div className="mt-6 text-xs text-muted-foreground">Tap to reveal</div>
          </div>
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
        <Button variant="outline" size="icon" onClick={next} disabled={index === cards.length - 1}>
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <Button variant="ghost" onClick={() => { setCards([]); setTopic(""); }} className="text-muted-foreground">
        Try a different topic
      </Button>
    </div>
  );
};

export default FlashcardsView;
