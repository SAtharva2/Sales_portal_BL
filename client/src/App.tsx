import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/auth-context";
import AppLayout from "@/components/layout/app-layout";

import LoginPage from "@/pages/login";
import DashboardPage from "@/pages/dashboard";
import LeadJourneyPage from "@/pages/lead-journey";
import AdminDashboardPage from "@/pages/admin-dashboard";
import NotFound from "@/pages/not-found";

// Protected Route Wrapper
function ProtectedRoute({ component: Component, adminOnly = false }: { component: React.ComponentType, adminOnly?: boolean }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Redirect to="/login" />;
  
  // Check if current user is admin (using the email logic for mockup)
  const isAdmin = user?.email === "admin@nbfc.com" || user?.email?.includes("admin") || user?.role === "Manager";
  if (adminOnly && !isAdmin) return <Redirect to="/dashboard" />;
  
  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      
      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute component={DashboardPage} />
      </Route>
      <Route path="/admin">
        <ProtectedRoute component={AdminDashboardPage} adminOnly />
      </Route>
      <Route path="/leads/new">
        <ProtectedRoute component={LeadJourneyPage} />
      </Route>

      <Route path="/">
        <Redirect to="/login" />
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
