"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Loader2 } from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalBudget: 0,
    totalSpent: 0,
    budgetCount: 0,
  });

  const [budgetList, setBudgetList] = useState([]);   // Preview: only 4
  const [allBudgets, setAllBudgets] = useState([]);   // Graph: all budgets
  const [expenseList, setExpenseList] = useState([]); // Recent expenses

  /* ----------------------------------------------
      FETCH DASHBOARD SUMMARY + RECENT EXPENSES
  ------------------------------------------------*/
  const loadDashboard = async () => {
    try {
      setLoading(true);

      if (!user) return;

      const email = encodeURIComponent(
        user?.primaryEmailAddress?.emailAddress || ""
      );

      /* -------------------------------------
           FETCH BUDGET SUMMARY
      -------------------------------------*/
      const res = await fetch(`/api/budgets?email=${email}`);
      const data = await res.json();

      const totalBudget = data.reduce(
        (acc, item) => acc + Number(item.amount),
        0
      );
      const totalSpent = data.reduce(
        (acc, item) => acc + Number(item.totalSpend || 0),
        0
      );

      setStats({
        totalBudget,
        totalSpent,
        budgetCount: data.length,
      });

      // ⭐ All budgets for chart
      setAllBudgets(data);

      // ⭐ Only 4 budgets for preview list
      setBudgetList(data.slice(0, 4));

      /* -------------------------------------
           FETCH RECENT EXPENSES
      -------------------------------------*/
      const resExp = await fetch(
        `/api/expenses?recent=true&email=${email}`
      );
      const expData = await resExp.json();

      setExpenseList(expData.slice(0, 5));
    } catch (e) {
      console.log("Dashboard error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [user]);

  /* ----------------------------------------------
      LOADING SCREEN
  ------------------------------------------------*/
  if (loading || !user)
    return (
      <div className="p-10 flex justify-center items-center text-gray-600">
        <Loader2 className="animate-spin w-6 h-6" />
      </div>
    );

  /* ----------------------------------------------
      UI STARTS BELOW
  ------------------------------------------------*/
  return (
    <div className="p-10 space-y-10">

      {/* Greeting Section */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text animate-fadeIn">
          Welcome back, {user.firstName} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-lg">
          Track, manage & grow your finances — all in one place.
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">

        <div className="p-6 bg-white shadow-lg rounded-2xl border hover:shadow-xl transition">
          <p className="text-gray-500 text-sm">Total Budget</p>
          <h2 className="text-3xl font-bold text-purple-600 mt-2">
            ₹{stats.totalBudget}
          </h2>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-2xl border hover:shadow-xl transition">
          <p className="text-gray-500 text-sm">Total Spent</p>
          <h2 className="text-3xl font-bold text-red-500 mt-2">
            ₹{stats.totalSpent}
          </h2>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-2xl border hover:shadow-xl transition">
          <p className="text-gray-500 text-sm">Total Budgets</p>
          <h2 className="text-3xl font-bold text-indigo-500 mt-2">
            {stats.budgetCount}
          </h2>
        </div>
      </div>

      {/* ⭐ SINGLE FULL-WIDTH BAR GRAPH */}
      <div className="p-6 bg-gray-100 shadow-lg rounded-2xl border w-full">
        <h2 className="text-2xl font-semibold mb-6">Budget vs Spent</h2>

        <div style={{ width: "100%", height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={allBudgets}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(val) => `₹${val}`} />
              <Legend />

              <Bar
                dataKey="amount"
                name="Total Budget"
                fill="#8b5cf6"
                barSize={40}
              />
              <Bar
                dataKey="totalSpend"
                name="Spent"
                fill="#ef4444"
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Budget List Preview */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Your Budgets</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgetList.map((b) => (
            <div
              key={b.id}
              className="p-6 bg-white rounded-2xl shadow-md border hover:shadow-xl transition cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="text-3xl p-2 bg-purple-100 rounded-xl">
                    {b.icon}
                  </div>
                  <p className="text-xl font-semibold">{b.name}</p>
                </div>

                <p className="text-xl font-bold text-gray-700">₹{b.amount}</p>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="h-2 bg-purple-500 rounded-full"
                    style={{
                      width: `${Math.min(
                        (b.totalSpend / b.amount) * 100,
                        100
                      )}%`,
                    }}
                  ></div>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  Spent: ₹{b.totalSpend ?? 0} • Remaining:{" "}
                  <span className="text-green-600">
                    ₹{b.amount - (b.totalSpend ?? 0)}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Expenses */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Recent Expenses</h2>

        {expenseList.length === 0 ? (
          <p className="text-gray-500">No recent expenses yet.</p>
        ) : (
          <div className="space-y-3">
            {expenseList.map((exp) => (
              <div
                key={exp.id}
                className="p-4 bg-white rounded-xl shadow border flex justify-between items-center animate-fadeIn"
              >
                <p className="font-medium">{exp.name}</p>
                <p className="font-bold text-gray-800">₹{exp.amount}</p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
