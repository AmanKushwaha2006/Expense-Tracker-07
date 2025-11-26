"use client";

import { UserButton } from "@clerk/nextjs";
import { Search } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div className="w-full border-b bg-white/70 backdrop-blur-xl shadow-sm sticky top-0 z-50">
      <div className="px-6 py-4 flex justify-between items-center">

        {/* Search */}
        <div className="flex items-center gap-3 bg-gray-200/60 px-4 py-2 rounded-xl shadow-inner">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-gray-700 placeholder-gray-500 outline-none"
          />
        </div>

        {/* User */}
        <UserButton />
      </div>
    </div>
  );
}
