import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Budgets, Expenses } from "@/utils/schema";
import { eq } from "drizzle-orm";

export async function DELETE(...args) {
  const context = args[1];
  const params = await context.params;
  const id = Number(params.id);

  if (isNaN(id)) {
    return NextResponse.json({ error: "Invalid budget id" }, { status: 400 });
  }

  try {
    // delete expenses first
    await db.delete(Expenses).where(eq(Expenses.budgetId, id));

    // delete budget
    await db.delete(Budgets).where(eq(Budgets.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
