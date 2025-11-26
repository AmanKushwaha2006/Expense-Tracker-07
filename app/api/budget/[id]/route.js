import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Budgets, Expenses } from "@/utils/schema";
import { eq, sql, getTableColumns } from "drizzle-orm";

// ✔ WORKS WITH NEXT.JS 15 (params is async)
export async function GET(...args) {
  const context = args[1];
  const params = await context.params;
  const id = Number(params.id);

  if (isNaN(id)) {
    return NextResponse.json(
      { error: "Invalid ID received", received: params.id },
      { status: 400 }
    );
  }

  try {
    const result = await db
      .select({
        ...getTableColumns(Budgets),
        totalSpend: sql`COALESCE(SUM(${Expenses.amount}), 0)`.mapWith(Number),
        totalItem: sql`COUNT(${Expenses.id})`.mapWith(Number),
      })
      .from(Budgets)
      .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
      .where(eq(Budgets.id, id))
      .groupBy(
        Budgets.id,
        Budgets.name,
        Budgets.amount,
        Budgets.icon,
        Budgets.createdBy
      );

    return NextResponse.json(result[0] || {});
  } catch (err) {
    console.log("API ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
