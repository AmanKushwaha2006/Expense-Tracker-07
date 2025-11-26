import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Expenses, Budgets } from "@/utils/schema";
import { eq, desc } from "drizzle-orm";

/* -----------------------------------------
    GET EXPENSES
------------------------------------------*/
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const budgetId = searchParams.get("budgetId");
    const recent = searchParams.get("recent");
    const userEmail = searchParams.get("email");

    // Recent expenses for dashboard
    if (recent === "true" && userEmail) {
      const result = await db
        .select()
        .from(Expenses)
        .leftJoin(Budgets, eq(Expenses.budgetId, Budgets.id))
        .where(eq(Budgets.createdBy, userEmail))
        .orderBy(desc(Expenses.id))
        .limit(5);

      return NextResponse.json(
        result.map((r) => ({
          id: r.expenses.id,
          name: r.expenses.name,
          amount: r.expenses.amount,
          createdAt: r.expenses.createdAt,
        }))
      );
    }

    // Expenses by budget id
    if (budgetId) {
      const result = await db
        .select()
        .from(Expenses)
        .where(eq(Expenses.budgetId, Number(budgetId)))
        .orderBy(desc(Expenses.id));

      return NextResponse.json(result);
    }

    return NextResponse.json([]);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


/* -----------------------------------------
    ADD EXPENSE
------------------------------------------*/
export async function POST(req) {
  try {
    const body = await req.json();
    const { name, amount, budgetId, createdAt, createdBy } = body;

    if (!name || !amount || !budgetId || !createdAt || !createdBy) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    await db.insert(Expenses).values({
      name,
      amount: Number(amount),
      budgetId: Number(budgetId),
      createdAt,
      createdBy,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
