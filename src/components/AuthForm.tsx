"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "register";
};

function homeForRole(role: string | null) {
  if (role === "admin") return "/admin";
  if (role === "owner") return "/owner";
  return "/stores";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "owner">("customer");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    try {
      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName.trim(), role } },
        });

        if (signUpError) {
          setError(signUpError.message);
          setLoading(false);
          return;
        }

        // No session means Supabase is waiting for email confirmation.
        if (!data.session) {
          setMessage("Account created. Check your email to confirm, then log in.");
          setLoading(false);
          return;
        }

        // Full page load, so the server sees the new login cookie.
        window.location.assign(homeForRole(role));
        return;
      }

      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({ email, password });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      // Full page load, so the server sees the new login cookie.
      window.location.assign(homeForRole(profile?.role ?? null));
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-green-700">
        {isRegister ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-2 text-center text-sm text-gray-600">
        {isRegister
          ? "Join QuickCart and skip the queue."
          : "Log in to continue shopping."}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        {isRegister && (
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-600 focus:outline-none"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-600 focus:outline-none"
          />
          {isRegister && (
            <p className="mt-1 text-xs text-gray-500">At least 8 characters.</p>
          )}
        </div>

        {isRegister && (
          <div>
            <label htmlFor="role" className="block text-sm font-medium">
              I am a
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as "customer" | "owner")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-600 focus:outline-none"
            >
              <option value="customer">Customer</option>
              <option value="owner">Supermarket Owner</option>
            </select>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-600 py-2 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {loading ? "Please wait..." : isRegister ? "Sign Up" : "Log In"}
        </button>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
        )}
        {message && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-800">
            {message}
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        {isRegister ? "Already have an account?" : "New to QuickCart?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-green-700 hover:underline"
        >
          {isRegister ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
