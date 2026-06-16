import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AnimatedPage from "@/components/AnimatedPage";
import Index from "./pages/Index.tsx";
import InterviewMode from "./pages/InterviewMode.tsx";
import Login from "./pages/Login.tsx";
import MyStudySets from "./pages/MyStudySets.tsx";
import Signup from "./pages/Signup.tsx";
import Study from "./pages/Study.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"           element={<AnimatedPage><Index /></AnimatedPage>} />
        <Route path="/login"      element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/signup"     element={<AnimatedPage><Signup /></AnimatedPage>} />
        <Route path="/interviews" element={<AnimatedPage><InterviewMode /></AnimatedPage>} />
        <Route path="/sets"       element={<AnimatedPage><MyStudySets /></AnimatedPage>} />
        <Route path="/study"      element={<AnimatedPage><Study /></AnimatedPage>} />
        <Route path="*"           element={<AnimatedPage><NotFound /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AnimatedRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
