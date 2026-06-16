import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/contexts/language-context";
import { LANGUAGES } from "@/lib/translations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Library, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const { loading, signOut, user } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const isStudy = location.pathname === "/study";
  const isSets = location.pathname === "/sets";
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  const handleLogout = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/95 border-b border-border/60" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        {/* Left: logo + auth buttons */}
        <div className="flex items-center gap-1">
          <button onClick={() => navigate("/")} className="flex items-center group mr-1">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
          </button>

          {!loading && !user && !isAuthPage && (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                {t.nav.login}
              </Button>
              <Button variant="hero" size="sm" onClick={() => navigate("/signup")}>
                {t.nav.signup}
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
                  {t.nav.openApp}
                </Button>
              ) : (
                <Button variant="ghost" size="default" onClick={() => navigate("/")}>
                  {t.nav.home}
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleLogout}>
                {t.nav.logout}
              </Button>
            </>
          )}
        </div>

        {/* Right: icon buttons */}
        <div className="flex items-center gap-1">
          {!isSets && (
            <Button variant="ghost" size="icon" aria-label="My Study Sets" onClick={() => navigate("/sets")}>
              <Library className="h-4 w-4" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Select value={language} onValueChange={(v) => setLanguage(v as typeof language)}>
            <SelectTrigger className="h-7 w-[40px] text-sm border-none bg-transparent shadow-none focus:ring-0 px-1 gap-0">
              <SelectValue>
                {LANGUAGES.find((l) => l.code === language)?.flag}
              </SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.code} value={lang.code} className="text-xs">
                  {lang.flag} {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
