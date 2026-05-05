import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BrainCircuit, CheckCircle2, Code2, Database, GitBranch, Server, Sparkles } from "lucide-react";

const categories = [
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Server },
  { id: "data", label: "Data", icon: Database },
  { id: "git", label: "Git", icon: GitBranch },
];

const questions = [
  {
    id: "react-state",
    category: "Frontend",
    difficulty: "Junior",
    question: "What is the difference between props and state in React?",
    answer:
      "Props are passed from a parent component and should be treated as read-only. State belongs to the component and changes over time through user actions, server data, or app logic.",
    hint: "Think about ownership: who controls the data?",
  },
  {
    id: "rest-auth",
    category: "Backend",
    difficulty: "Mid",
    question: "How would you protect a REST API endpoint?",
    answer:
      "Use authentication to identify the user, authorization to check permissions, input validation to reject bad data, rate limiting for abuse protection, and HTTPS to protect traffic.",
    hint: "Authentication answers who you are. Authorization answers what you can do.",
  },
  {
    id: "sql-index",
    category: "Data",
    difficulty: "Mid",
    question: "What is a database index and when can it hurt performance?",
    answer:
      "An index helps the database find rows faster, like a lookup table. It can hurt write performance because inserts, updates, and deletes also need to update the index.",
    hint: "Indexes speed up reads but add work to writes.",
  },
  {
    id: "git-rebase",
    category: "Git",
    difficulty: "Junior",
    question: "What is the difference between merge and rebase?",
    answer:
      "Merge preserves the branch history and creates a merge commit. Rebase moves your commits on top of another branch, creating a cleaner linear history.",
    hint: "One preserves the graph, the other rewrites your local story.",
  },
];

const InterviewMode = () => {
  const [selectedCategory, setSelectedCategory] = useState("frontend");
  const activeQuestion = questions.find((question) => question.category.toLowerCase() === selectedCategory) ?? questions[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-5 py-7">
        <div className="mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Interview mode
          </div>
          <h1 className="text-3xl font-display leading-tight">Software Interview Prep</h1>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Practice common engineering questions with hints and clear answers.
          </p>
        </div>

        <section className="mb-7 grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-lg border bg-card p-4 text-left transition-all ${
                selectedCategory === category.id ? "border-primary shadow-sm shadow-primary/10" : "hover:border-primary/40"
              }`}
            >
              <category.icon className="mb-3 h-5 w-5 text-primary" />
              <span className="text-sm font-semibold">{category.label}</span>
            </button>
          ))}
        </section>

        <Card className="mb-5 overflow-hidden">
          <CardContent className="p-4">
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <Badge variant="secondary">{activeQuestion.category}</Badge>
                  <span className="text-xs text-muted-foreground">{activeQuestion.difficulty}</span>
                </div>
                <h2 className="text-lg font-semibold leading-snug">{activeQuestion.question}</h2>
              </div>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="hint">
                <AccordionTrigger>Show hint</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{activeQuestion.hint}</AccordionContent>
              </AccordionItem>
              <AccordionItem value="answer">
                <AccordionTrigger>Show answer</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{activeQuestion.answer}</AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <section className="space-y-3">
          {questions.map((question) => (
            <Card key={question.id}>
              <CardContent className="flex items-start gap-3 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant="outline">{question.category}</Badge>
                    <span className="text-xs text-muted-foreground">{question.difficulty}</span>
                  </div>
                  <p className="text-sm font-medium leading-snug">{question.question}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <Button className="mt-6 w-full" variant="hero">
          Start mock interview
        </Button>
      </main>
    </div>
  );
};

export default InterviewMode;
