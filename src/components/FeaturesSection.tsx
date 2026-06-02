import { BarChart3, Brain, Layers, MessageSquare, Target, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Question Generation",
    description: "Create interview questions for a topic, category, difficulty, and role level in seconds.",
  },
  {
    icon: MessageSquare,
    title: "Answer Coaching",
    description: "Submit your answer and get strengths, weaknesses, missing points, and a better version.",
  },
  {
    icon: Target,
    title: "Score Out Of 100",
    description: "See a clear score so every practice round has a measurable signal.",
  },
  {
    icon: Layers,
    title: "Role-Level Practice",
    description: "Tune prompts for intern, junior, mid-level, senior, or lead interviews.",
  },
  {
    icon: BarChart3,
    title: "Gap Analysis",
    description: "Find the concepts your answer missed before the real interview does.",
  },
  {
    icon: Zap,
    title: "Follow-Up Questions",
    description: "Practice the next question an interviewer would naturally ask.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-32 bg-surface-warm">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-display tracking-tight mb-6 animate-reveal-up">
            Everything you need to interview better
          </h2>
          <p className="text-lg text-muted-foreground animate-reveal-up" style={{ animationDelay: "80ms" }}>
            Built around realistic practice, specific feedback, and fast iteration.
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
