import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Mail, Lock, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function Login() {
    const [role, setRole] = useState<"customer" | "seller">("customer");
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // On mount: check if user is already logged in OR handle OAuth callback
    useEffect(() => {
        // Check existing session on load
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                navigate("/home", { replace: true });
            }
        });

        // Listen for new sign-in events (covers Google OAuth and email login)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if ((event === "SIGNED_IN" || event === "TOKEN_REFRESHED") && session?.user) {
                navigate("/home", { replace: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [navigate]);

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);
        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                // Navigation handled by onAuthStateChange above
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { role },
                    },
                });
                if (error) throw error;
                toast.success("Check your email for the confirmation link!");
            }
        } catch (error: any) {
            toast.error(error.message || "An error occurred during authentication.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw error;
        } catch (error: any) {
            toast.error(error.message || "Failed to initiate Google login.");
        }
    };

    return (
        <div className="min-h-screen font-sans bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
                <h1 className="font-display text-4xl font-bold tracking-tighter text-gray-900">
                    KL Store
                </h1>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    {isLogin ? "Welcome back" : "Create your account"}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    >
                        {isLogin ? "Sign up" : "Log in"}
                    </button>
                </p>
                <button
                    onClick={() => {
                        localStorage.setItem('skippedLogin', 'true');
                        navigate("/home");
                    }}
                    className="mt-3 text-sm text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
                >
                    Skip for now →
                </button>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-[440px]">
                <div className="bg-white py-8 px-4 shadow-xl shadow-gray-200/50 sm:rounded-2xl sm:px-10 border border-gray-100">

                    {/* Role selector tabs */}
                    <div className="flex p-1 space-x-1 bg-gray-100 rounded-xl mb-8">
                        <button
                            onClick={() => setRole("customer")}
                            className={`w-full rounded-lg py-2.5 text-sm font-semibold leading-5 transition-all duration-200 ${role === "customer"
                                ? "bg-white text-blue-700 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            Customer
                        </button>
                        <button
                            onClick={() => setRole("seller")}
                            className={`w-full rounded-lg py-2.5 text-sm font-semibold leading-5 transition-all duration-200 ${role === "seller"
                                ? "bg-white text-blue-700 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            Seller / Brand
                        </button>
                    </div>

                    {/* Prioritize Google Auth */}
                    <div className="mt-2 mb-8">
                        <button
                            onClick={handleGoogleLogin}
                            className="w-full flex justify-center items-center gap-3 py-4 px-4 border border-gray-200 shadow-sm rounded-xl bg-white text-base font-bold text-gray-800 hover:bg-gray-50 transition-all duration-200"
                        >
                            <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Continue with Google
                        </button>
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-3 bg-white text-gray-500 font-medium">Or continue with email</span>
                        </div>
                    </div>

                    <form className="space-y-5" onSubmit={handleEmailAuth}>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm text-gray-900 bg-white"
                                placeholder="Email Address"
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm text-gray-900 bg-white"
                                placeholder="Password"
                            />
                        </div>

                        {isLogin && (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600">
                                        Remember me
                                    </label>
                                </div>
                                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                                    Forgot password?
                                </a>
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full py-6 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <span>{isLogin ? "Login with Email" : "Sign up with Email"}</span>
                            )}
                        </Button>
                    </form>

                    {role === "seller" && (
                        <div className="mt-8 rounded-xl bg-blue-50 p-4 border border-blue-100">
                            <div className="flex gap-3">
                                <Sparkles className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-sm font-semibold text-blue-900">Reach a premium audience</h3>
                                    <p className="mt-1 text-sm text-blue-700">
                                        Join KL Store as a verified seller and showcase your products to our exclusive customer base.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
