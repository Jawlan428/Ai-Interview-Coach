import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-28">
      <div className="container mx-auto px-6">
        <div className="animate-reveal-up max-w-3xl mx-auto text-center bg-primary rounded-3xl p-14 shadow-xl shadow-primary/20">
          <h2 className="text-3xl sm:text-4xl font-display text-primary-foreground mb-4 leading-tight">
            Your next exam doesn't have to be stressful
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
            Join thousands of students who study less but remember more. Free to start, no credit card needed.
          </p>
          <Button
            variant="secondary"
            size="xl"
            onClick={() => navigate("/study")}
            className="group"
          >
            Start studying now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
