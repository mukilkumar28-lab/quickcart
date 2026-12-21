"use client";

import Link from "next/link";
import { useState } from "react";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "owner">("customer");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Phase 4: this will call Supabase Auth. For now we only show a message.
    setMessage("Form works. Supabase login will be connected in Phase 4.");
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
          className="w-full rounded-lg bg-green-600 py-2 font-semibold text-white hover:bg-green-700"
        >
          {isRegister ? "Sign Up" : "Log In"}
        </button>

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