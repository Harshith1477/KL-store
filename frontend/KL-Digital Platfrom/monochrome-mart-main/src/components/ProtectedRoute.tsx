import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { loading, user } = useAuth();
    const location = useLocation();

    // Show spinner while loading auth state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    const skippedLogin = localStorage.getItem('skippedLogin') === 'true';

    // Ensure user is authenticated or explicitly skipped login
    if (!user && !skippedLogin) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    // Allow access to children for authenticated users or those who skipped
    return <>{children}</>;
}
