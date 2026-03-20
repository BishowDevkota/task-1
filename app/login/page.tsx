"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error: apiError } = await authApi.login({ username, password });

    if (apiError || !data?.token) {
      setError(apiError?.message ?? "Invalid credentials. Please try again.");
      setLoading(false);
      return;
    }

    // Fetch user info (find user by username)
    const { data: users } = await authApi.getUsers();
    const user = users?.find((u) => u.username === username) ?? {
      id: 0,
      username,
      email: "",
      password: "",
    };

    login(data.token, user);
    router.push("/products");
  }

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-gold blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-60 h-60 rounded-full bg-gold-light blur-[80px]" />
      </div>
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-sm animate-slide-up">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block">
            <p className="font-display text-3xl font-light text-cream">
              Boutique
            </p>
          </Link>
          <p className="font-mono text-gold text-xs tracking-[0.25em] uppercase mt-2">
            Members Area
          </p>
        </div>

        <div className="bg-ink-900 border border-ink-800 p-8">
          <h1 className="font-display text-2xl font-light text-cream mb-2">
            Welcome Back
          </h1>
          <p className="text-ink-400 text-sm mb-8">
            Sign in to access your cart and orders
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-xs tracking-[0.15em] uppercase text-ink-400 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                className="w-full bg-ink-950 border border-ink-700 text-cream px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-ink-600"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block font-mono text-xs tracking-[0.15em] uppercase text-ink-400 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full bg-ink-950 border border-ink-700 text-cream px-4 py-3 pr-11 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-ink-600"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 p-3">
                <AlertCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-ink-950 py-3 font-medium text-sm tracking-wide hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing In…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-ink-800">
            <p className="text-ink-500 text-xs text-center">
              Demo credentials are pre-filled
            </p>
          </div>
        </div>

        <p className="text-center mt-6 text-ink-500 text-sm">
          <Link href="/products" className="hover:text-gold transition-colors">
            Continue as guest →
          </Link>
        </p>
      </div>
    </div>
  );
}
