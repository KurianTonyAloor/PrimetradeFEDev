"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  // Fetch current user data on load
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/dashboard/me", {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch user");
        
        const data = await res.json();
        setName(data.name);
        setEmail(data.email);

      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    const token = localStorage.getItem("token");

    try {
      // Call the "updateMe" route [cite: "routes/dashboard.js"]
      const res = await fetch("http://localhost:5000/api/dashboard/me", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, email }),
      });
      
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to update.");
      } else {
        setSuccess("Profile updated successfully!");
        // Update state with newly saved data
        setName(data.name);
        setEmail(data.email);
      }
    } catch (err) {
      setError("Failed to connect to server.");
    }
    
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Profile Settings
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl">
        
        {loading ? (
          <div className="space-y-4">
            <div className="h-5 bg-gray-200 rounded-full w-1/4 animate-pulse mb-6"></div>
            <div className="h-10 bg-gray-200 rounded-lg w-full animate-pulse"></div>
            <div className="h-5 bg-gray-200 rounded-full w-1/4 animate-pulse mb-6"></div>
            <div className="h-10 bg-gray-200 rounded-lg w-full animate-pulse"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.targe.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>
            
            {error && (
              <div className="text-center text-red-600 p-3 bg-red-100 border border-red-300 rounded-lg">
                {error}
              </div>
            )}
            
            {success && (
              <div className="text-center text-green-600 p-3 bg-green-100 border border-green-300 rounded-lg">
                {success}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </motion.button>
          </form>
        )}
      </div>
    </motion.div>
  );
}