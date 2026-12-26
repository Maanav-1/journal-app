import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage'; 
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import OAuthCallback from './pages/OAuthCallback';
import { useAuthStore } from './store/useAuthStore';
import { Toaster } from "@/components/ui/sonner"

/**
 * Higher-order component to protect routes. 
 * Redirects to /auth if no token is found.
 * Redirects back to dashboard if role is missing.
 */
function ProtectedRoute({ 
  children, 
  requiredRole 
}: { 
  children: React.ReactNode; 
  requiredRole?: string; 
}) {
  const { token, roles } = useAuthStore();
  
  // 1. No token? Go to Auth/Login page
  if (!token) return <Navigate to="/auth" />;
  
  // 2. Wrong role? Back to Dashboard
  if (requiredRole && !roles.includes(requiredRole)) {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/oauth-callback" element={<OAuthCallback />} />

        {/* Private User Route */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        {/* Private Admin Route (Guarded) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Catch-all redirect to Landing */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
}