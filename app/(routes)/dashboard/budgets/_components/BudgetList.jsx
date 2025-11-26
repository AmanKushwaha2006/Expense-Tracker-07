"use client";

import React, { useEffect, useState } from 'react'
import CreateBudget from './CreateBudget'
import { useUser } from '@clerk/nextjs'
import {useRouter} from 'next/navigation'

// ✅ PDF EXPORT ADDED (IMPORT)
import ExportBudgetsPDF from "@/components/pdf/ExportBudgetsPDF";

function BudgetList() {

  const { user } = useUser();
  const router = useRouter();

  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ PDF EXPORT ADDED (NEW STATE FOR EXPENSES)
  const [expenses, setExpenses] = useState([]);

  // -------------------------
  // FIRST: define getBudgetList
  // -------------------------
  const getBudgetList = async () => {
    try {
      setLoading(true);

      const email = encodeURIComponent(user?.primaryEmailAddress?.emailAddress || "");
      const res = await fetch(`/api/budgets?email=${email}`);
      if (!res.ok) throw new Error("Failed to fetch budgets");

      const data = await res.json();
      setBudgets(data);

      console.log("Budget List:", data);
    } catch (err) {
      console.error("getBudgetList error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ PDF EXPORT ADDED (FETCH ALL EXPENSES FOR EXPORT ONLY)
  const getAllExpenses = async () => {
    try {
      const res = await fetch(`/api/expenses`);
      const data = await res.json();
      setExpenses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("getAllExpenses error:", err);
      setExpenses([]);
    }
  };

  // -------------------------
  // THEN define refreshBudgets
  // -------------------------
  const refreshBudgets = () => {
    getBudgetList();
    getAllExpenses(); // ✅ PDF EXPORT ADDED
  };

  useEffect(() => {
    if (user) {
      getBudgetList();
      getAllExpenses(); // ✅ PDF EXPORT ADDED
    }
  }, [user]);

  // ⭐ Skeleton Cards
  const skeletonCards = Array(6)
    .fill(0)
    .map((_, i) => (
      <div 
        key={i}
        className="p-5 rounded-xl shadow-md bg-gray-100 animate-pulse border border-gray-200"
      >
        <div className="flex items-center justify-between">
          <div className="text-3xl bg-gray-300 h-10 w-10 rounded-lg"></div>
          <div className="h-6 w-20 bg-gray-300 rounded"></div>
        </div>

        <div className="mt-4 h-2 bg-gray-300 rounded-full w-full"></div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="h-4 bg-gray-300 w-32 rounded"></div>
          <div className="h-4 bg-gray-300 w-24 rounded"></div>
          <div className="h-4 bg-gray-300 w-28 rounded"></div>
        </div>
      </div>
  ));

  return (
    <div className='mt-3'>

      {/* ✅ PDF EXPORT ADDED (SAFE BUTTON ABOVE GRID) */}
      <div className="mb-4">
        <ExportBudgetsPDF budgets={budgets} expenses={expenses} />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        
        {/* PASS refresh function */}
        <CreateBudget onBudgetCreated={refreshBudgets} />

        {/* ⭐ SHOW SKELETON IF LOADING */}
        {loading && skeletonCards}

        {/* ⭐ IF NOT LOADING & NO BUDGETS */}
        {!loading && budgets.length === 0 && (
          <p className="text-gray-500 col-span-full text-center">
            No budgets added yet.
          </p>
        )}

        {/* ⭐ SHOW REAL BUDGETS */}
        {!loading && budgets.length > 0 && budgets.map((b) => {
          const remaining = b.amount - (b.totalSpend ?? 0);

          return (
            <div 
              key={b.id}
              className='p-5 rounded-xl shadow-md bg-white hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer border border-gray-200'
              onClick={() => router.push(`/dashboard/expenses/${b.id}`)}
            >

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl p-2 rounded-lg bg-purple-100">
                    {b.icon}
                  </div>
                  <h2 className="text-xl font-semibold">{b.name}</h2>
                </div>

                <span className="text-lg font-bold text-gray-700">
                  ₹{b.amount}
                </span>
              </div>

              <div className="mt-4">
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div 
                    className="h-2 rounded-full bg-purple-500"
                    style={{
                      width: `${Math.min((b.totalSpend / b.amount) * 100, 100)}%`
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-between text-sm text-gray-600">
                <p>Total Spent: <span className="font-bold text-purple-600">₹{b.totalSpend ?? 0}</span></p>
                <p>Items: <span className="font-bold">{b.totalItem ?? 0}</span></p>
                <p>Remaining: <span className="font-bold text-green-600">₹{remaining}</span></p>
              </div>

            </div>
          );
        })}

      </div>
    </div>
  )
}

export default BudgetList;
