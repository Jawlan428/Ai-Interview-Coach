import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isStudy = location.pathname === "/study";

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => navigate("/")} className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display tracking-tight">StudyMind</span>
        </button>

        <div className="flex items-center gap-3">
          {!isStudy ? (
            <Button variant="hero" size="default" onClick={() => navigate("/study")}>
              Open App
            </Button>
          ) : (
            <Button variant="ghost" size="default" onClick={() => navigate("/")}>
              Home
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
