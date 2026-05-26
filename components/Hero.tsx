"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="text-center py-24 px-8">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl font-bold leading-tight"
      >
        AI Image Caption <br />
        & Analyzer
      </motion.h1>

      <p className="mt-6 text-slate-300 text-lg max-w-2xl mx-auto">
        Upload images and let AI understand, describe, detect objects,
        extract text, and answer questions intelligently.
      </p>

      <Link
        href="/dashboard"
        className="inline-block mt-8 px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition"
      >
        Try Now
      </Link>
    </section>
  );
}