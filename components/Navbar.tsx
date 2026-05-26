"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-white/10 backdrop-blur-lg">
      <div className="flex items-center gap-3">
        <Sparkles className="text-cyan-400" />
        <h1 className="text-2xl font-bold">VisionGPT</h1>
      </div>

      <Link
        href="/dashboard"
        className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition"
      >
        Launch App
      </Link>
    </nav>
  );
}