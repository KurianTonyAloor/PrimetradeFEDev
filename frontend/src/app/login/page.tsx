"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // Import Link for navigation
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong.");
      } else {
        // --- Success ---
        localStorage.setItem("token", data.token);
        router.push("/dashboard"); // Redirect to dashboard
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen text-white">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-container w-full max-w-md p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* --- Form Group: Email --- */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-4 py-3 rounded-lg shadow-sm 
              bg-black/20 border border-white/20 focus:border-white 
              focus:ring-white focus:ring-opacity-50"
            />
          </div>

          {/* --- Form Group: Password --- */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-3 rounded-lg shadow-sm 
              bg-black/20 border border-white/20 focus:border-white 
              focus:ring-white focus:ring-opacity-50" 
            />
          </div>

          {/* --- Error Message --- */}
          {error && (
            <div className="text-center text-red-400 p-2 bg-red-900/30 rounded-lg">
              {error}
            </div>
          )}

          {/* --- Submit Button --- */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 text-lg font-semibold text-black bg-white rounded-lg shadow-md hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </motion.button>
        </form>

        {/* --- Link to Register Page --- */}
        <p className="mt-6 text-center text-gray-300">
          Don't have an account?{" "}
          <Link href="/register" className="font-medium text-white hover:underline">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}