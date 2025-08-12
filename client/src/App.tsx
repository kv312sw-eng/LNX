import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import TokenInfo from "@/pages/token-info";
import Trading from "@/pages/trading";
import Documentation from "@/pages/documentation";
import Roadmap from "@/pages/roadmap";
import Team from "@/pages/team";
import Community from "@/pages/community";
import Contact from "@/pages/contact";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/token-info" component={TokenInfo} />
          <Route path="/trading" component={Trading} />
          <Route path="/documentation" component={Documentation} />
          <Route path="/roadmap" component={Roadmap} />
          <Route path="/team" component={Team} />
          <Route path="/community" component={Community} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
