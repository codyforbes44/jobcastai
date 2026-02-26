import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2, ShieldX } from "lucide-react";

const ProtectedRoute = () => {
  const { user, isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4 p-6 text-center">
        <ShieldX className="w-16 h-16 text-destructive" />
        <h1 className="text-2xl font-display font-bold">Access Denied</h1>
        <p className="text-muted-foreground max-w-md">
          You don't have admin privileges. Contact an administrator if you believe this is an error.
        </p>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
