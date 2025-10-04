import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Landing from "./pages/Landing";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Onboarding from "./pages/Onboarding";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { useState } from "react";

const queryClient = new QueryClient();

// Auth routing component
const AuthRoutes = () => {
  const { isAuthenticated, hasCompletedOnboarding } = useAuth();
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [forceRefresh, setForceRefresh] = useState(0);
  const navigate = useNavigate();

  // If authenticated but not onboarded, redirect to onboarding
  if (isAuthenticated && !hasCompletedOnboarding) {
    return <Navigate to="/onboarding" replace />;
  }

  // If fully authenticated and onboarded, redirect to dashboard
  if (isAuthenticated && hasCompletedOnboarding) {
    return <Navigate to="/dashboard" replace />;
  }

  // Show auth forms
  if (authMode === "signin") {
    return (
      <SignIn
        onBack={() => navigate("/")}
        onSignUp={() => setAuthMode("signup")}
        onSuccess={() => {
          // Force a refresh of the auth state
          setForceRefresh(prev => prev + 1);
        }}
      />
    );
  }

  return (
    <SignUp
      onBack={() => navigate("/")}
      onSignIn={() => setAuthMode("signin")}
      onSuccess={() => {
        // Force a refresh of the auth state
        setForceRefresh(prev => prev + 1);
      }}
    />
  );
};

const AppContent = () => {
  const { isAuthenticated, hasCompletedOnboarding } = useAuth();
  const navigate = useNavigate();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      
      {/* Auth routes */}
      <Route path="/auth" element={<AuthRoutes />} />
      
      {/* Onboarding route - requires auth but not onboarding completion */}
      <Route 
        path="/onboarding" 
        element={
          <ProtectedRoute>
            <Onboarding onComplete={() => navigate("/dashboard", { replace: true })} />
          </ProtectedRoute>
        } 
      />
      
      {/* Dashboard route - requires auth and onboarding completion */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute requireOnboarding>
            <Index />
          </ProtectedRoute>
        } 
      />
      
      {/* Redirect authenticated users appropriately */}
      <Route 
        path="/login" 
        element={
          isAuthenticated 
            ? <Navigate to={hasCompletedOnboarding ? "/dashboard" : "/onboarding"} replace />
            : <Navigate to="/auth" replace />
        } 
      />
      
      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
