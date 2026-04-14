import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

const sampleCards = [
  { front: "What is mitochondria?", back: "The powerhouse of the cell — it generates most of the cell's supply of ATP, used as chemical energy." },
  { front: "Define photosynthesis", back: "The process by which green plants convert sunlight, water, and CO₂ into glucose and oxygen." },
  { front: "What is the Krebs cycle?", back: "A series of chemical reactions in the mitochondrial matrix that generates electron carriers and GTP from acetyl-CoA." },
  { front: "What is osmosis?", back: "The movement of water molecules through a selectively permeable membrane from a region of lower solute concentration to higher solute concentration." },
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
        <Button variant="outline" size="icon" onClick={next} disabled={index === sampleCards.length - 1}>
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default FlashcardsView;
