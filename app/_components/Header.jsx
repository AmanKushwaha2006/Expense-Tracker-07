"use client";

import Image from "next/image";
import React from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Header() {
  const { user, isSignedIn } = useUser();

  return (
    <div className="w-full z-50 backdrop-blur-xl bg-white/40 border-b border-white/20 shadow-sm">
      <div className="w-full px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="logo"
            width={160}
            height={100}
            className="drop-shadow"
          />
        </div>

        {/* Right side */}
        {isSignedIn ? (
          <div className="flex items-center gap-4">

            {/* NEW DASHBOARD BUTTON */}
            <Link href="/dashboard">
              <button className="px-5 py-2 font-medium rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition">
                Dashboard
              </button>
            </Link>

            {/* Clerk profile button */}
            <UserButton />
          </div>
        ) : (
          <Link href="/sign-in">
            <button className="px-6 py-3 text-white font-semibold rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition-all">
              ✨ Get Started
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}
