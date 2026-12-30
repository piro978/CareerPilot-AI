
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "This is a frontend demonstration. Authentication will be integrated in a later phase."
    );
  }

  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-5 py-16">

        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">

          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-3xl">
              🔐
            </div>

            <h1 className="mt-5 text-3xl font-bold text-slate-900">
              Welcome Back
            </h1>

            <p className="mt-3 text-sm text-slate-500">
              Login to your CareerPilot AI account
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold"
              >
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-16 outline-none focus:border-blue-600"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-sm text-blue-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                onClick={() =>
                  setMessage("Password recovery will be available after authentication is integrated.")
                }
                className="text-blue-600"
              >
                Forgot Password?
              </button>

            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Login
            </button>

            {message && (
              <p
                role="status"
                className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700"
              >
                {message}
              </p>
            )}

          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}

            <button
              type="button"
              onClick={() =>
                setMessage("Registration will be available in a later phase.")
              }
              className="font-semibold text-blue-600"
            >
              Sign Up
            </button>
          </p>

        </div>

      </main>

      <Footer />

    </div>
  );
}
