
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Explore from "@/pages/explore";
import Events from "@/pages/events";
import ClubDetails from "@/pages/club-details";
import Resources from "@/pages/resources";
import Collaboration from "@/pages/collaboration";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/explore" component={Explore} />
      <Route path="/events" component={Events} />
      <Route path="/club/:id" component={ClubDetails} />
      <Route path="/resources" component={Resources} />
      <Route path="/collaboration" component={Collaboration} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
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
