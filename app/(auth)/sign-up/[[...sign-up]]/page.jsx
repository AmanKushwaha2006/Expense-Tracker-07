"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 p-4">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-extrabold text-white text-center mb-6">
          Create Your Account 🚀
        </h1>

        <SignUp
          appearance={{
            elements: {
              card: "bg-transparent shadow-none",
              formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-700 text-white w-full rounded-xl py-3 font-semibold transition",
              formFieldInput:
                "bg-white/20 border border-white/30 text-white placeholder-white/70 rounded-xl",
              formFieldLabel: "text-white",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 transition rounded-xl",
            },
            layout: {
              logoImageUrl: "/logo.svg",
              socialButtonsPlacement: "bottom",
            },
          }}
          layout="card"
        />
      </div>
    </div>
  );
}
