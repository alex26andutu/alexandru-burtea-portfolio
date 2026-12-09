/*
 * DESIGN SYSTEM: Warm Editorial Craft
 * App root with LanguageProvider for EN/NL bilingual support
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import { findPage } from "./lib/routes";

// Pages come from lib/routes.ts, the same list the prerender and sitemap use.
function Router() {
  const [location] = useLocation();
  const page = findPage(location);
  if (!page) return <NotFound />;
  return page.kind === "home" ? <Home /> : <CategoryPage category={page.category} />;
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
