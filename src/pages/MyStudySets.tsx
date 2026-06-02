import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { defaultStudyIcon as BookOpen, progressSummary, progressTrend, studySets } from "@/lib/study-progress";
import { BrainCircuit, Clock3, Flame, Layers, Plus, Sparkles, Target, Timer, TrendingUp } from "lucide-react";

const MyStudySets = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-5 py-7">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Your library
            </div>
            <h1 className="text-3xl font-display leading-tight">My Study Sets</h1>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Pick up where you left off and keep your study material organized.
            </p>
          </div>
          <Button size="icon" variant="hero" aria-label="Add study set" onClick={() => navigate("/study")}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        <section className="mb-7 grid grid-cols-3 gap-3">
          <div className="rounded-lg border bg-card p-3">
            <div className="text-xl font-bold">{progressSummary.sets}</div>
            <div className="text-xs text-muted-foreground">Sets</div>
          </div>
          <div className="rounded-lg border bg-card p-3">
            <div className="text-xl font-bold">{progressSummary.cards}</div>
            <div className="text-xs text-muted-foreground">Cards</div>
          </div>
          <div className="rounded-lg border bg-card p-3">
            <div className="text-xl font-bold">{progressSummary.quizzes}</div>
            <div className="text-xs text-muted-foreground">Quizzes</div>
          </div>
        </section>

        <section className="mb-7 grid gap-3">
          <div className="rounded-lg border bg-card p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Progress dashboard</h2>
                <p className="text-xs text-muted-foreground">This week across all sets</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-md bg-muted/60 p-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Timer className="h-3.5 w-3.5" />
                  Study time
                </div>
                <div className="mt-1 text-2xl font-bold">{progressSummary.minutesThisWeek}m</div>
              </div>
              <div className="rounded-md bg-muted/60 p-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Target className="h-3.5 w-3.5" />
                  Accuracy
                </div>
                <div className="mt-1 text-2xl font-bold">{progressSummary.averageAccuracy}%</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium">Overall progress</span>
                <span className="text-muted-foreground">{progressSummary.averageProgress}%</span>
              </div>
              <Progress value={progressSummary.averageProgress} className="h-2" />
            </div>
            <div className="mt-4 flex h-20 items-end gap-2">
              {progressTrend.map((item) => (
                <div key={item.day} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-primary/70"
                    style={{ height: `${Math.max(12, item.minutes * 1.45)}px` }}
                    aria-label={`${item.day}: ${item.minutes} minutes`}
                  />
                  <span className="text-[10px] text-muted-foreground">{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-card p-3">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Flame className="h-3.5 w-3.5 text-primary" />
                Strongest
              </div>
              <div className="text-sm font-semibold leading-snug">{progressSummary.strongestSet.subject}</div>
              <div className="text-xs text-muted-foreground">{progressSummary.strongestSet.accuracy}% accuracy</div>
            </div>
            <button
              className="rounded-lg border bg-card p-3 text-left transition-colors hover:border-primary/40"
              onClick={() => navigate("/study?tab=review")}
            >
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <BrainCircuit className="h-3.5 w-3.5 text-primary" />
                Needs review
              </div>
              <div className="text-sm font-semibold leading-snug">{progressSummary.weakQuestions} weak questions</div>
              <div className="text-xs text-muted-foreground">Practice now</div>
            </button>
          </div>
        </section>

        <Card className="mb-7 overflow-hidden border-primary/20 bg-primary/5">
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold">Interview Mode</h2>
                <p className="text-xs text-muted-foreground">Practice software engineering questions.</p>
              </div>
            </div>
            <Button size="sm" variant="hero" onClick={() => navigate("/interviews")}>
              Start
            </Button>
          </CardContent>
        </Card>

        <section className="space-y-4">
          {studySets.map((set) => (
            <Card key={set.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="mb-4 flex items-start gap-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${set.accent}`}>
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <Badge variant="secondary">{set.subject}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock3 className="h-3 w-3" />
                        {set.lastStudied}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold leading-snug">{set.title}</h2>
                  </div>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Layers className="h-4 w-4 text-primary" />
                    {set.cards} flashcards
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Target className="h-4 w-4 text-primary" />
                    {set.quizzes} quizzes
                  </div>
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium">Progress</span>
                    <span className="text-muted-foreground">
                      {set.progress}% progress · {set.accuracy}% accuracy
                    </span>
                  </div>
                  <Progress value={set.progress} className="h-2" />
                </div>

                <Button className="w-full" variant="outline" onClick={() => navigate("/study")}>
                  Continue studying
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
};

export default MyStudySets;
