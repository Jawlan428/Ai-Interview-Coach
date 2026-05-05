import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, BrainCircuit, Clock3, Layers, Plus, Sparkles, Target } from "lucide-react";

const studySets = [
  {
    id: "software-architecture",
    title: "Software Architecture: Design Patterns",
    subject: "Architecture",
    cards: 36,
    quizzes: 4,
    progress: 72,
    lastStudied: "Today",
    accent: "bg-primary/10 text-primary",
  },
  {
    id: "data-structures",
    title: "Data Structures: Trees & Graphs",
    subject: "Algorithms",
    cards: 22,
    quizzes: 3,
    progress: 48,
    lastStudied: "Yesterday",
    accent: "bg-accent/15 text-accent",
  },
  {
    id: "web-apis",
    title: "Web APIs: REST & Authentication",
    subject: "Backend",
    cards: 16,
    quizzes: 2,
    progress: 28,
    lastStudied: "3 days ago",
    accent: "bg-secondary text-secondary-foreground",
  },
];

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
            <div className="text-xl font-bold">{studySets.length}</div>
            <div className="text-xs text-muted-foreground">Sets</div>
          </div>
          <div className="rounded-lg border bg-card p-3">
            <div className="text-xl font-bold">74</div>
            <div className="text-xs text-muted-foreground">Cards</div>
          </div>
          <div className="rounded-lg border bg-card p-3">
            <div className="text-xl font-bold">9</div>
            <div className="text-xs text-muted-foreground">Quizzes</div>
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
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium">Progress</span>
                    <span className="text-muted-foreground">{set.progress}%</span>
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
