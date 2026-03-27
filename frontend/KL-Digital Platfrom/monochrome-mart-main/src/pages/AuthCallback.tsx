import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AuthCallback() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        // Check if Supabase returned an error in the URL
        const error = searchParams.get("error");
        const errorDescription = searchParams.get("error_description");

        if (error) {
            console.error("OAuth error:", error, errorDescription);
            const message = errorDescription
                ? decodeURIComponent(errorDescription)
                : "Authentication failed. Please try again.";
            setErrorMsg(message);
            toast.error("Sign-in failed: " + message);
            setTimeout(() => navigate("/login", { replace: true }), 3000);
            return;
        }

        // No error — try to get session (Supabase exchanges the ?code= automatically)
        supabase.auth.getSession().then(({ data: { session }, error: sessionError }) => {
            if (sessionError) {
                console.error("Session error:", sessionError);
                toast.error("Failed to establish session. Please try again.");
                navigate("/login", { replace: true });
                return;
            }
            if (session?.user) {
                navigate("/", { replace: true });
                return;
            }

            // Fallback: wait for auth state change
            const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
                if (session?.user) {
                    subscription.unsubscribe();
                    navigate("/", { replace: true });
                }
            });

            // Timeout fallback — don't spin forever
            const timeout = setTimeout(() => {
                subscription.unsubscribe();
                toast.error("Sign-in timed out. Please try again.");
                navigate("/login", { replace: true });
            }, 8000);

            return () => {
                clearTimeout(timeout);
                subscription.unsubscribe();
            };
        });
    }, [navigate, searchParams]);

    if (errorMsg) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4 p-8 text-center">
                <AlertCircle className="h-12 w-12 text-red-500" />
                <h2 className="text-xl font-bold text-gray-900">Sign-in Failed</h2>
                <p className="text-gray-500 text-sm max-w-md">{errorMsg}</p>
                <p className="text-gray-400 text-xs">Redirecting you back to login...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
            <p className="text-gray-500 text-sm font-medium">Completing sign-in…</p>
        </div>
    );
}
