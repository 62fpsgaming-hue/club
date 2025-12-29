
import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Explore from "@/pages/explore";
import Events from "@/pages/events";
import ClubDetails from "@/pages/club-details";
import Resources from "@/pages/resources";
import Collaboration from "@/pages/collaboration";
import AuthPage from "@/pages/auth-page";

function ProtectedRoute({ component: Component, roles, ...rest }: { component: React.ComponentType<any>, roles?: string[], [key: string]: any }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return null;
  if (!user) return <Redirect to="/auth" />;
  
  if (roles && !roles.includes(user.role)) {
    return <Redirect to="/" />;
  }
  
  return <Component {...rest} />;
}

function Router() {
  const { user } = useAuth();

  return (
    <Switch>
      <Route path="/auth">
        {user ? <Redirect to="/" /> : <AuthPage />}
      </Route>
      
      <Route path="/">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/explore">
        <ProtectedRoute component={Explore} />
      </Route>
      <Route path="/events">
        <ProtectedRoute component={Events} />
      </Route>
      <Route path="/club/:id">
        <ProtectedRoute component={ClubDetails} />
      </Route>
      <Route path="/resources">
        <ProtectedRoute 
          component={Resources} 
          roles={["LEAD", "MEMBER"]} 
        />
      </Route>
      <Route path="/collaboration">
        <ProtectedRoute 
          component={Collaboration} 
          roles={["LEAD", "MEMBER"]} 
        />
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
