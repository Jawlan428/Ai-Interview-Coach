import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { BookOpen, Library } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, signOut, user } = useAuth();
  const isStudy = location.pathname === "/study";
  const isSets = location.pathname === "/sets";
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  const handleLogout = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => navigate("/")} className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display tracking-tight">AI Interview Coach</span>
        </button>

        <div className="flex items-center gap-2">
          {!isSets && (
            <Button variant="ghost" size="icon" aria-label="My Study Sets" onClick={() => navigate("/sets")}>
              <Library className="h-4 w-4" />
            </Button>
          )}

          {!loading && !user && !isAuthPage && (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button variant="hero" size="sm" onClick={() => navigate("/signup")}>
                Signup
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate("/interviews")}>
                Guest
              </Button>
            </>
          )}

          {!loading && user && (
            <>
              <span className="hidden max-w-36 truncate text-xs text-muted-foreground sm:inline">
                {user.email}
              </span>
              {!isStudy ? (
                <Button variant="hero" size="default" onClick={() => navigate("/interviews")}>
                  Open App
                </Button>
              ) : (
                <Button variant="ghost" size="default" onClick={() => navigate("/")}>
                  Home
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
