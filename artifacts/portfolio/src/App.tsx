import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';

// Layout & UI
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CustomCursor } from '@/components/ui/custom-cursor';

// Pages
import Home from '@/pages/home';
import Work from '@/pages/work';
import CaseStudy from '@/pages/case-study';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import Resume from '@/pages/resume';
import AdminPage from '@/pages/admin';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

// Admin and Resume routes get a standalone layout (no global nav/footer)
const STANDALONE_PREFIXES = ['/admin', '/resume'];

function PortfolioRoutes() {
  const [location] = useLocation();
  const isStandalone = STANDALONE_PREFIXES.some(
    (prefix) => location === prefix || location.startsWith(prefix + '/')
  );

  const routes = (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work" component={Work} />
        <Route path="/work/:slug" component={CaseStudy} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/resume" component={Resume} />
        <Route path="/admin" component={AdminPage} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );

  if (isStandalone) return routes;

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="min-h-[100dvh] flex flex-col">{routes}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          {/* Admin CSS vars — scoped so they don't affect the public site palette */}
          <style>{`
            :root {
              --admin-bg: hsl(240 20% 7%);
              --admin-card: hsl(240 18% 10%);
              --admin-surface: hsl(240 16% 15%);
              --admin-border: hsl(240 14% 20%);
              --admin-fg: hsl(240 20% 92%);
              --admin-faint: hsl(240 10% 55%);
              --admin-input-bg: hsl(240 18% 13%);
            }
          `}</style>
          <PortfolioRoutes />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
