import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { interviewQuestions } from "@/lib/study-progress";
import {
  AlertCircle,
  BrainCircuit,
  CheckCircle2,
  Lightbulb,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";

type GeneratedQuestion = {
  question: string;
  expectedPoints: string[];
  hint: string;
  source: "ai" | "fallback";
};

type InterviewFeedback = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  missingPoints: string[];
  improvedAnswer: string;
  followUpQuestion: string;
  source: "ai" | "fallback";
};

const categoryOptions = Array.from(new Set(interviewQuestions.map((question) => question.category)));
const difficultyOptions = ["Junior", "Mid", "Senior"];
const roleLevelOptions = ["Intern", "Junior", "Mid-level", "Senior", "Lead"];

const fallbackQuestionFor = (category: string): GeneratedQuestion => {
  const fallback =
    interviewQuestions.find((question) => question.category.toLowerCase() === category.toLowerCase()) ??
    interviewQuestions[0];

  return {
    question: fallback.question,
    expectedPoints: fallback.keywords,
    hint: fallback.hint,
    source: "fallback",
  };
};

const scoreFallbackAnswer = (answer: string, expectedPoints: string[], improvedAnswer: string): InterviewFeedback => {
  const normalized = answer.toLowerCase();
  const matched = expectedPoints.filter((point) => normalized.includes(point.toLowerCase()));
  const lengthScore = Math.min(25, Math.floor(answer.trim().length / 10));
  const keywordScore = expectedPoints.length ? Math.round((matched.length / expectedPoints.length) * 65) : 35;
  const structureScore = /because|for example|however|also|first|second/i.test(answer) ? 10 : 0;
  const score = Math.min(100, keywordScore + lengthScore + structureScore);
  const missing = expectedPoints.filter((point) => !matched.includes(point));

  return {
    score,
    strengths: matched.length ? matched.map((point) => `Covered ${point}.`) : ["You made a clear attempt."],
    weaknesses: missing.length ? ["The answer needs more complete coverage of the core concepts."] : [],
    missingPoints: missing,
    improvedAnswer,
    followUpQuestion: "Can you give a concrete example from a real project?",
    source: "fallback",
  };
};

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];

const InterviewMode = () => {
  const [topic, setTopic] = useState("React fundamentals");
  const [category, setCategory] = useState(categoryOptions[0] ?? "Frontend");
  const [difficulty, setDifficulty] = useState("Junior");
  const [roleLevel, setRoleLevel] = useState("Junior");
  const [generatedQuestion, setGeneratedQuestion] = useState<GeneratedQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [notice, setNotice] = useState("");

  const fallbackStaticQuestion = useMemo(
    () =>
      interviewQuestions.find((question) => question.category.toLowerCase() === category.toLowerCase()) ??
      interviewQuestions[0],
    [category],
  );

  const generateQuestion = async () => {
    if (!topic.trim() || isGenerating) return;

    setIsGenerating(true);
    setNotice("");
    setFeedback(null);
    setUserAnswer("");

    try {
      const { data, error } = await supabase.functions.invoke("ai-interview", {
        body: {
          action: "generate_question",
          topic: topic.trim(),
          category,
          difficulty,
          roleLevel,
        },
      });

      if (error) throw error;

      const question = typeof data?.question === "string" ? data.question : "";
      if (!question.trim()) throw new Error("AI did not return a question.");

      setGeneratedQuestion({
        question,
        expectedPoints: asStringArray(data?.expectedPoints),
        hint: typeof data?.hint === "string" ? data.hint : "",
        source: "ai",
      });
    } catch (error) {
      setGeneratedQuestion(fallbackQuestionFor(category));
      setNotice(
        error instanceof Error
          ? `AI question generation failed, so a built-in practice question was loaded. ${error.message}`
          : "AI question generation failed, so a built-in practice question was loaded.",
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!generatedQuestion || userAnswer.trim().length < 20 || isEvaluating) return;

    setIsEvaluating(true);
    setNotice("");
    setFeedback(null);

    try {
      const { data, error } = await supabase.functions.invoke("ai-interview", {
        body: {
          action: "evaluate_answer",
          question: generatedQuestion.question,
          answer: userAnswer.trim(),
          topic: topic.trim(),
          category,
          difficulty,
          roleLevel,
        },
      });

      if (error) throw error;

      setFeedback({
        score: Math.max(0, Math.min(100, Math.round(Number(data?.score) || 0))),
        strengths: asStringArray(data?.strengths),
        weaknesses: asStringArray(data?.weaknesses),
        missingPoints: asStringArray(data?.missingPoints),
        improvedAnswer: typeof data?.improvedAnswer === "string" ? data.improvedAnswer : "",
        followUpQuestion: typeof data?.followUpQuestion === "string" ? data.followUpQuestion : "",
        source: "ai",
      });
    } catch (error) {
      setFeedback(
        scoreFallbackAnswer(userAnswer, generatedQuestion.expectedPoints, fallbackStaticQuestion.answer),
      );
      setNotice(
        error instanceof Error
          ? `AI evaluation failed, so local fallback feedback was used. ${error.message}`
          : "AI evaluation failed, so local fallback feedback was used.",
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  const resetPractice = () => {
    setGeneratedQuestion(null);
    setUserAnswer("");
    setFeedback(null);
    setNotice("");
  };

  const startFollowUp = () => {
    if (!feedback?.followUpQuestion) return;
    setGeneratedQuestion({
      question: feedback.followUpQuestion,
      expectedPoints: [],
      hint: "Build on your previous answer and add a concrete example.",
      source: feedback.source,
    });
    setUserAnswer("");
    setFeedback(null);
    setNotice("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-5 py-7">
        <div className="mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            AI Interview Coach
          </div>
          <h1 className="text-3xl font-display leading-tight">Practice interviews with AI feedback</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Generate role-specific interview questions, answer in your own words, and get focused coaching on what to
            improve next.
          </p>
        </div>

        {notice && (
          <div className="mb-5 flex gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{notice}</p>
          </div>
        )}

        <Card className="mb-5 overflow-hidden">
          <CardContent className="space-y-4 p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium" htmlFor="interview-topic">
                  Topic
                </label>
                <Input
                  id="interview-topic"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  placeholder="e.g. React hooks, REST APIs, SQL indexing"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="interview-category">
                  Category
                </label>
                <select
                  id="interview-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="interview-difficulty">
                  Difficulty
                </label>
                <select
                  id="interview-difficulty"
                  value={difficulty}
                  onChange={(event) => setDifficulty(event.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  {difficultyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium" htmlFor="interview-role-level">
                  Role level
                </label>
                <select
                  id="interview-role-level"
                  value={roleLevel}
                  onChange={(event) => setRoleLevel(event.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  {roleLevelOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={resetPractice} disabled={isGenerating || isEvaluating}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button onClick={generateQuestion} disabled={!topic.trim() || isGenerating || isEvaluating}>
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                Generate
              </Button>
            </div>
          </CardContent>
        </Card>

        {generatedQuestion && (
          <Card className="mb-5 overflow-hidden">
            <CardContent className="p-4 sm:p-5">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{category}</Badge>
                    <Badge variant="outline">{difficulty}</Badge>
                    <span className="text-xs text-muted-foreground">{roleLevel}</span>
                    {generatedQuestion.source === "fallback" && <Badge variant="outline">Fallback</Badge>}
                  </div>
                  <h2 className="text-lg font-semibold leading-snug">{generatedQuestion.question}</h2>
                  {generatedQuestion.hint && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Hint:</span> {generatedQuestion.hint}
                    </p>
                  )}
                </div>
              </div>

              <Textarea
                value={userAnswer}
                onChange={(event) => {
                  setUserAnswer(event.target.value);
                  setFeedback(null);
                }}
                placeholder="Type your interview answer here..."
                className="min-h-40 resize-none"
              />

              <Button
                className="mt-4 w-full"
                onClick={evaluateAnswer}
                disabled={userAnswer.trim().length < 20 || isEvaluating || isGenerating}
              >
                {isEvaluating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Target className="mr-2 h-4 w-4" />}
                Evaluate Answer
              </Button>
            </CardContent>
          </Card>
        )}

        {feedback && (
          <section className="mb-5 rounded-lg border bg-card p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold">Interview feedback</h2>
                  {feedback.source === "fallback" && <Badge variant="outline">Fallback</Badge>}
                </div>
                <p className="text-xs text-muted-foreground">Based on clarity, completeness, and role fit.</p>
              </div>
              <div className="text-3xl font-bold text-primary">{feedback.score}</div>
            </div>
            <Progress value={feedback.score} className="mb-5 h-2" />

            <div className="grid gap-4 sm:grid-cols-2">
              <FeedbackList icon={CheckCircle2} title="Strengths" items={feedback.strengths} empty="Clear starting point." />
              <FeedbackList icon={AlertCircle} title="Weaknesses" items={feedback.weaknesses} empty="No major weaknesses called out." />
              <FeedbackList icon={Lightbulb} title="Missing points" items={feedback.missingPoints} empty="No major gaps." />
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 sm:col-span-2">
                <div className="mb-2 text-xs font-semibold uppercase text-primary">Improved answer</div>
                <p className="text-sm leading-relaxed">{feedback.improvedAnswer || fallbackStaticQuestion.answer}</p>
              </div>
              {feedback.followUpQuestion && (
                <div className="rounded-lg border p-4 sm:col-span-2">
                  <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Follow-up question</div>
                  <p className="mb-4 text-sm font-medium leading-relaxed">{feedback.followUpQuestion}</p>
                  <Button variant="outline" onClick={startFollowUp}>
                    Practice follow-up
                  </Button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

const FeedbackList = ({
  icon: Icon,
  title,
  items,
  empty,
}: {
  icon: typeof CheckCircle2;
  title: string;
  items: string[];
  empty: string;
}) => (
  <div>
    <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
      <Icon className="h-4 w-4 text-primary" />
      {title}
    </div>
    <ul className="space-y-2 text-sm text-muted-foreground">
      {(items.length ? items : [empty]).map((item) => (
        <li key={item} className="rounded-md bg-muted/50 px-3 py-2">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default InterviewMode;
