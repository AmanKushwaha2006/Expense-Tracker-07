"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import EmojiPicker from "emoji-picker-react";
import ExportExpensesPDF from "@/components/pdf/ExportExpensesPDF"; // ✅ PDF EXPORT

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// ---------------- EDIT BUDGET FORM ----------------

function EditBudgetForm({ budgetInfo, onUpdated }) {
  const [name, setName] = useState(budgetInfo.name);
  const [amount, setAmount] = useState(budgetInfo.amount);
  const [icon, setIcon] = useState(budgetInfo.icon);
  const [showEmoji, setShowEmoji] = useState(false);

  const saveBudget = async () => {
    const res = await fetch("/api/budget/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: budgetInfo.id,
        name,
        amount,
        icon,
      }),
    });

    if (!res.ok) {
      toast.error("Failed to update budget");
      return;
    }

    toast.success("Budget updated!");
    setShowEmoji(false);
    onUpdated();
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="relative">
        <label className="text-sm font-medium">Icon</label>
        <button
          className="text-4xl bg-purple-100 p-3 rounded-xl hover:scale-110 transition"
          onClick={() => setShowEmoji(!showEmoji)}
        >
          {icon}
        </button>

        {showEmoji && (
          <div className="absolute z-50 mt-2">
            <EmojiPicker
              onEmojiClick={(e) => {
                setIcon(e.emoji);
                setShowEmoji(false);
              }}
            />
          </div>
        )}
      </div>

      <div>
        <label className="text-sm font-medium">Budget Name</label>
        <input
          className="w-full px-3 py-2 border rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Amount</label>
        <input
          type="number"
          className="w-full px-3 py-2 border rounded-lg"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <button
        onClick={saveBudget}
        className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
      >
        Save Budget
      </button>
    </div>
  );
}

// ---------------- MAIN PAGE ----------------

export default function ExpensesScreen() {
  const params = useParams();
  const id = params.id;
  const { user } = useUser();
  const router = useRouter();

  const [budgetInfo, setBudgetInfo] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const loadBudgetInfo = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/budget/${id}`);
      const data = await res.json();

      setBudgetInfo({
        ...data,
        amount: Number(String(data.amount).replace(/[^0-9.-]/g, "")),
        totalSpend: Number(data.totalSpend ?? 0),
        totalItem: Number(data.totalItem ?? 0),
      });
    } catch (e) {
      console.log("Error loading budget:", e);
    } finally {
      setLoading(false);
    }
  };

  const loadExpenses = async () => {
    try {
      const res = await fetch(`/api/expenses?budgetId=${id}`);
      const data = await res.json();
      setExpenses(Array.isArray(data) ? data : []);
    } catch (e) {
      console.log("Error loading expenses:", e);
      setExpenses([]);
    }
  };

  useEffect(() => {
    if (user && id) {
      loadBudgetInfo();
      loadExpenses();
    }
  }, [user, id]);

  const addExpense = async (e) => {
    e.preventDefault();

    if (!name || !amount) {
      toast.error("Please enter name and amount.");
      return;
    }

    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          amount: Number(amount),
          budgetId: Number(id),
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        toast.error("Failed to add expense");
        return;
      }

      toast.success(`Added: ${name} (₹${amount})`);
      setName("");
      setAmount("");

      await loadExpenses();
      await loadBudgetInfo();
    } catch {
      toast.error("Server error while adding expense");
    }
  };

  const deleteExpense = async (expenseId) => {
    try {
      const res = await fetch(`/api/expenses/${expenseId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        toast.error("Failed to delete expense");
        return;
      }

      setExpenses((prev) => prev.filter((ex) => ex.id !== expenseId));
      loadBudgetInfo();
      toast.success("Expense deleted");
    } catch {
      toast.error("Server error");
    }
  };

  const deleteBudget = async () => {
    try {
      const res = await fetch(`/api/budget/${id}/delete`, {
        method: "DELETE",
      });

      if (!res.ok) {
        toast.error("Failed to delete budget");
        return;
      }

      toast.success("Budget deleted");
      router.push("/dashboard/budgets");
    } catch {
      toast.error("Server error while deleting budget");
    }
  };

  if (loading || !budgetInfo)
    return <div className="p-10 text-lg">Loading...</div>;

  return (
    <div className="p-10 space-y-10">

      {/* ✅ PDF EXPORT BUTTON ADDED SAFELY */}
      <div className="mb-4">
        <ExportExpensesPDF expenses={expenses} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT SIDE — BUDGET SUMMARY */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl shadow-lg bg-white border hover:shadow-xl transition">

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="text-4xl p-3 rounded-xl bg-purple-100">
                  {budgetInfo.icon}
                </div>
                <h2 className="text-2xl font-semibold">{budgetInfo.name}</h2>
              </div>

              <span className="text-3xl font-bold text-purple-600">
                ₹{budgetInfo.amount}
              </span>
            </div>

            <div className="mt-6">
              <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                <div
                  className="h-3 bg-purple-500 transition-all duration-700"
                  style={{
                    width: `${Math.min(
                      (budgetInfo.totalSpend / budgetInfo.amount) * 100,
                      100
                    )}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="mt-6 text-gray-600 space-y-2">
              <p className="flex justify-between text-lg">
                <span>Total Spent:</span>
                <span className="font-bold text-purple-600">
                  ₹{budgetInfo.totalSpend}
                </span>
              </p>

              <p className="flex justify-between text-lg">
                <span>Items:</span>
                <span className="font-bold">{budgetInfo.totalItem}</span>
              </p>

              <p className="flex justify-between text-lg">
                <span>Remaining:</span>
                <span className="font-bold text-green-600">
                  ₹{budgetInfo.amount - budgetInfo.totalSpend}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — ADD EXPENSE + TABLE */}
        <div className="lg:col-span-2 space-y-10">

          {/* ADD EXPENSE */}
          <div className="p-6 rounded-2xl shadow-lg bg-white border hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold mb-6">Add Expense</h2>

            <form onSubmit={addExpense} className="space-y-5">
              <div>
                <label className="font-medium text-gray-700">
                  Expense Name
                </label>
                <input
                  type="text"
                  className="w-full mt-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-purple-400"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  className="w-full mt-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-purple-400"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold text-lg shadow-md"
              >
                Add Expense
              </button>
            </form>
          </div>

          {/* EXPENSE TABLE */}
          <div>
            <h2 className="text-3xl font-semibold mb-4">Expenses</h2>

            {expenses.length === 0 ? (
              <p className="text-gray-500 text-lg">No expenses added yet.</p>
            ) : (
              <div className="overflow-hidden rounded-xl border shadow-md bg-white">
                <table className="w-full text-left">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="py-3 px-6">Name</th>
                      <th className="py-3 px-6">Amount</th>
                      <th className="py-3 px-6">Date</th>
                      <th className="py-3 px-6 text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {expenses.map((exp) => (
                      <tr key={exp.id} className="border-b">
                        <td className="py-3 px-6">{exp.name}</td>
                        <td className="py-3 px-6">₹{exp.amount}</td>
                        <td className="py-3 px-6">
                          {exp.createdAt?.split("T")[0]}
                        </td>
                        <td className="py-3 px-6 text-center">
                          <button
                            onClick={() => deleteExpense(exp.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
