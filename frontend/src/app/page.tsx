"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white text-center p-4">
      {/* Main content container with animation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <h1 className="text-6xl md:text-7xl font-bold mb-4">
          Welcome to the App
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12">
          Your modern, sleek, and professional dashboard.
        </p>
      </motion.div>

      {/* Button container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeInOut" }}
        className="flex flex-col sm:flex-row gap-6"
      >
        {/* Sign In Button (Secondary - clear glass) */}
        <Link href="/login" passHref>
          <motion.button
            whileHover={{ scale: 1.05, y: -5, background: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="glass-container cursor-pointer px-10 py-4 font-semibold text-lg rounded-xl"
            style={{ background: "rgba(30, 30, 30, 0.0)", border: "1px solid rgba(255, 255, 255, 0.2)" }} // More subtle
          >
            Sign In
          </motion.button>
        </Link>

        {/* Sign Up Button (Primary - "filled" glass) */}
        <Link href="/register" passHref>
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer px-10 py-4 font-semibold text-lg text-black bg-white rounded-xl shadow-lg hover:bg-gray-200 transition-colors"
          >
            Get Started
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}