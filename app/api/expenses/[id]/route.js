import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Expenses } from "@/utils/schema";
import { eq } from "drizzle-orm";

export async function DELETE(_req, context) {
  const params = await context.params;
  const expenseId = Number(params.id);

  if (isNaN(expenseId)) {
    return NextResponse.json({ error: "Invalid expense ID" }, { status: 400 });
  }

  try {
    await db.delete(Expenses).where(eq(Expenses.id, expenseId));
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
