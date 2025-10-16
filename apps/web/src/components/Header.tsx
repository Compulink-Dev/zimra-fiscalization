// components/header.tsx
"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg" />
            <span className="font-bold text-xl">ZIMRA GEM</span>
          </Link>
        </div>

        <nav className="hidden md:flex gap-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium hover:text-blue-600 transition-colors"
          >
            User Dashboard
          </Link>
          {/* <Link
            href="/admin/login"
            className="text-sm font-medium hover:text-blue-600 transition-colors"
          >
            Admin Portal
          </Link> */}
          <Link
            href="/features"
            className="text-sm font-medium hover:text-blue-600 transition-colors"
          >
            Features
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium hover:text-blue-600 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
