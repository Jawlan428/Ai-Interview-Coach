import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Layers, MessageSquare, Target, Plus, BookOpen } from "lucide-react";
import FlashcardsView from "@/components/study/FlashcardsView";
import QuizView from "@/components/study/QuizView";
import ChatView from "@/components/study/ChatView";
import WeakQuestionsView from "@/components/study/WeakQuestionsView";

type Tab = "flashcards" | "quiz" | "chat" | "review";

const tabs: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: Target },
  { id: "chat", label: "AI Tutor", icon: MessageSquare },
  { id: "review", label: "Weak Questions", icon: BrainCircuit },
];

const Study = () => {
  const [searchParams] = useSearchParams();
  const initialTab = useMemo(() => {
    const tab = searchParams.get("tab");
    return tabs.some((item) => item.id === tab) ? (tab as Tab) : "chat";
  }, [searchParams]);
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display">AI Interview Coach</h1>
              <p className="text-sm text-muted-foreground">Study tools are still available here</p>
            </div>
          </div>
          <Button variant="outline" size="default">
            <Plus className="w-4 h-4 mr-2" />
            Add Content
          </Button>
        </div>

        <div className="mb-8 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1 sm:flex sm:w-fit">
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

        {activeTab === "flashcards" && <FlashcardsView />}
        {activeTab === "quiz" && <QuizView />}
        {activeTab === "chat" && <ChatView />}
        {activeTab === "review" && <WeakQuestionsView />}
      </div>
    </div>
  );
};

export default Study;
