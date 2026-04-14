import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Layers, MessageSquare, Target, Plus, BookOpen } from "lucide-react";
import FlashcardsView from "@/components/study/FlashcardsView";
import QuizView from "@/components/study/QuizView";
import ChatView from "@/components/study/ChatView";

type Tab = "flashcards" | "quiz" | "chat";

const tabs: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: Target },
  { id: "chat", label: "AI Tutor", icon: MessageSquare },
];

const Study = () => {
  const [activeTab, setActiveTab] = useState<Tab>("chat");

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
              <h1 className="text-2xl font-display">StudyMind</h1>
              <p className="text-sm text-muted-foreground">Your AI tutor for any subject</p>
            </div>
          </div>
          <Button variant="outline" size="default">
            <Plus className="w-4 h-4 mr-2" />
            Add Content
          </Button>
        </div>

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

        {activeTab === "flashcards" && <FlashcardsView />}
        {activeTab === "quiz" && <QuizView />}
        {activeTab === "chat" && <ChatView />}
      </div>
    </div>
  );
};

export default Study;
