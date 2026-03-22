import { Brain, MessageSquare, Layers, BarChart3, Zap, Target } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Flashcard Generation",
    description: "Paste your notes and get perfectly structured flashcards in seconds. Spaced repetition built in.",
  },
  {
    icon: MessageSquare,
    title: "AI Study Chat",
    description: "Ask questions, get explanations, and dive deeper into any topic with your personal AI tutor.",
  },
  {
    icon: Target,
    title: "Adaptive Quizzes",
    description: "Quizzes that adjust to your knowledge gaps. Focus on what you don't know yet.",
  },
  {
    icon: Layers,
    title: "Organized Decks",
    description: "Keep your subjects tidy with decks, tags, and smart folders. Find anything instantly.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "See your retention curves, study streaks, and weak spots at a glance.",
  },
  {
    icon: Zap,
    title: "Lightning Reviews",
    description: "Quick 5-minute review sessions that fit between classes or during commutes.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-32 bg-surface-warm">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-display tracking-tight mb-6 animate-reveal-up">
            Everything you need to ace it
          </h2>
          <p className="text-lg text-muted-foreground animate-reveal-up" style={{ animationDelay: "80ms" }}>
            Built around how your brain actually learns — not how textbooks think it should.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="animate-reveal-up group bg-card rounded-2xl p-7 border border-border shadow-sm hover:shadow-md hover:shadow-foreground/5 transition-shadow duration-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold font-body mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
