import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, MessageSquareText, Sparkles } from "lucide-react";
import heroPattern from "@/assets/hero-pattern.png";
import { useLanguage } from "@/contexts/language-context";

const HeroSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { hero } = t;

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-surface-cool via-background to-surface-warm" />

      <div className="container relative z-10 mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="animate-reveal-up inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="w-4 h-4" />
            {hero.badge}
          </div>

          <h1
            className="animate-reveal-up text-5xl sm:text-6xl lg:text-7xl font-display tracking-tight leading-[1.05]"
            style={{ animationDelay: "80ms" }}
          >
            {hero.title.split("\n").map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </h1>

          <p
            className="animate-reveal-up max-w-lg text-lg text-muted-foreground leading-relaxed"
            style={{ animationDelay: "160ms" }}
          >
            {hero.description}
          </p>

          <div className="animate-reveal-up flex flex-wrap gap-4" style={{ animationDelay: "240ms" }}>
            <Button variant="hero" size="xl" onClick={() => navigate("/interviews")}>
              {hero.startPracticing}
            </Button>
            <Button variant="hero-outline" size="xl" onClick={() => navigate("/interviews")}>
              {hero.tryInterviewMode}
            </Button>
          </div>

          <div className="animate-reveal-up flex gap-8 pt-4" style={{ animationDelay: "320ms" }}>
            {[hero.stats.role, hero.stats.score, hero.stats.ai].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex justify-center items-center">
          <div className="relative">
            <img
              src={heroPattern}
              alt="Abstract interview coaching illustration"
              className="w-[480px] h-[480px] object-contain animate-float"
            />
            <div
              className="absolute top-12 -left-8 animate-reveal-up bg-card rounded-xl shadow-lg shadow-foreground/5 p-4 border border-border"
              style={{ animationDelay: "400ms" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{hero.floatingAnswerScored}</div>
                  <div className="text-xs text-muted-foreground">{hero.floatingAnswerScoredSub}</div>
                </div>
              </div>
            </div>
            <div
              className="absolute bottom-16 -right-4 animate-reveal-up bg-card rounded-xl shadow-lg shadow-foreground/5 p-4 border border-border"
              style={{ animationDelay: "500ms" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                  <MessageSquareText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{hero.floatingFollowUp}</div>
                  <div className="text-xs text-muted-foreground">{hero.floatingFollowUpSub}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
