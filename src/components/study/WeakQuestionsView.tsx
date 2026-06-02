import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Check, ChevronLeft, ChevronRight, RotateCcw, Target, X } from "lucide-react";
import { weakQuestions } from "@/lib/study-progress";

const WeakQuestionsView = () => {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [mastered, setMastered] = useState<string[]>([]);

  const activeQuestion = weakQuestions[index];
  const completion = useMemo(() => Math.round((mastered.length / weakQuestions.length) * 100), [mastered.length]);

  const markMastered = () => {
    setMastered((items) => (items.includes(activeQuestion.id) ? items : [...items, activeQuestion.id]));
    setRevealed(true);
  };

  const next = () => {
    setIndex((current) => Math.min(current + 1, weakQuestions.length - 1));
    setRevealed(false);
  };

  const prev = () => {
    setIndex((current) => Math.max(current - 1, 0));
    setRevealed(false);
  };

  const reset = () => {
    setIndex(0);
    setRevealed(false);
    setMastered([]);
  };

  return (
    <div className="mx-auto max-w-lg py-6">
      <div className="mb-5 rounded-lg border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Weak questions</h2>
            <p className="text-sm text-muted-foreground">Focus on the items most likely to raise your score.</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Target className="h-5 w-5" />
          </div>
        </div>
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium">Mastered today</span>
          <span className="text-muted-foreground">
            {mastered.length}/{weakQuestions.length}
          </span>
        </div>
        <Progress value={completion} className="h-2" />
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{activeQuestion.category}</Badge>
              <span className="text-xs text-muted-foreground">{activeQuestion.difficulty}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              {index + 1}/{weakQuestions.length}
            </span>
          </div>

          <h3 className="text-xl font-display leading-snug">{activeQuestion.prompt}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{activeQuestion.whyWeak}</p>

          {revealed && (
            <div className="mt-5 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="mb-2 text-xs font-semibold uppercase text-primary">Best answer</div>
              <p className="text-sm leading-relaxed">{activeQuestion.correctAnswer}</p>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => setRevealed(true)}>
              <X className="mr-2 h-4 w-4" />
              Review
            </Button>
            <Button onClick={markMastered}>
              <Check className="mr-2 h-4 w-4" />
              Got it
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-5 flex items-center justify-center gap-3">
        <Button variant="outline" size="icon" onClick={prev} disabled={index === 0}>
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={reset} disabled={!mastered.length && index === 0}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={next} disabled={index === weakQuestions.length - 1}>
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default WeakQuestionsView;
