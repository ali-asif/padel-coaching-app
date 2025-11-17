import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NavBar from "@/components/NavBar";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import AIAnalyzer from "@/pages/AIAnalyzer";
import Booking from "@/pages/Booking";
import DrillsLibrary from "@/pages/DrillsLibrary";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/ai-analyzer" component={AIAnalyzer} />
      <Route path="/booking" component={Booking} />
      <Route path="/drills" component={DrillsLibrary} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen">
          <NavBar />
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
