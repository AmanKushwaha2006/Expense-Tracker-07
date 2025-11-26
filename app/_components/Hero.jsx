"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wallet,
  BarChart3,
  ShieldCheck,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react";

export default function Hero() {
  return (
    <div className="bg-gray-50 text-gray-900">

      {/* ===========================
          HERO SECTION
      ============================ */}
      <section className="min-h-screen flex flex-col items-center text-center pt-24 px-4">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl sm:text-6xl font-extrabold leading-snug"
        >
          Track Your Money.
          <br />
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Control Your Future.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-lg text-gray-600 max-w-2xl"
        >
          Smart budgeting, real-time tracking, beautiful analytics.
          Manage your expenses effortlessly — anytime, anywhere.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <Link href="/sign-in">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:scale-105 transition-all">
              🚀 Start Tracking Now
            </button>
          </Link>
        </motion.div>

        {/* Dashboard Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16"
        >
          <Image
            src="/dashboard.jpg"
            width={900}
            height={500}
            alt="Dashboard Preview"
            className="rounded-2xl shadow-xl border"
          />
        </motion.div>

      </section>

      {/* ===========================
          FEATURES SECTION
      ============================ */}
      <section className="py-20 px-6 bg-white">
        <h2 className="text-center text-4xl font-bold mb-12">
          Powerful Features for Smarter Budgeting
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Smart Budgeting",
              desc: "Create unlimited budgets and track spending with beautiful visuals.",
              icon: <Wallet className="w-12 h-12 text-indigo-600" />,
            },
            {
              title: "Real-Time Analytics",
              desc: "Interactive charts help you understand your spending patterns.",
              icon: <BarChart3 className="w-12 h-12 text-purple-600" />,
            },
            {
              title: "Secure & Private",
              desc: "Your financial data is protected with enterprise-grade security.",
              icon: <ShieldCheck className="w-12 h-12 text-green-600" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-gray-50 rounded-2xl shadow hover:shadow-xl transition"
            >
              {item.icon}
              <h3 className="text-xl font-bold mt-4">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===========================
          HOW IT WORKS SECTION
      ============================ */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-center text-4xl font-bold mb-14">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              step: "01",
              title: "Create a Budget",
              desc: "Set your financial goals using a clean and intuitive UI.",
              icon: <TrendingUp className="w-10 h-10 text-indigo-600" />,
            },
            {
              step: "02",
              title: "Add Expenses",
              desc: "Track every purchase and stay aware of your money flow.",
              icon: <Clock className="w-10 h-10 text-purple-600" />,
            },
            {
              step: "03",
              title: "View Insights",
              desc: "Visual charts help you make smart financial decisions.",
              icon: <Zap className="w-10 h-10 text-pink-600" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              <p className="text-4xl font-extrabold text-gray-300">{item.step}</p>
              <div className="mt-2">{item.icon}</div>
              <h3 className="text-xl font-bold mt-4">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===========================
          CTA SECTION
      ============================ */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Transform Your Financial Life?
        </h2>
        <p className="text-lg opacity-90 mb-6">
          Start tracking smarter today — it's fast, secure & free.
        </p>

        <Link href="/sign-in">
          <button className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:scale-105 transition">
            ✨ Start Now — It’s Free
          </button>
        </Link>
      </section>

    </div>
  );
}
