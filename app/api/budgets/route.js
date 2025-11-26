/*import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Budgets, Expenses } from "@/utils/schema";
import {  eq, sql } from "drizzle-orm";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const userEmail = url.searchParams.get("email") || "";
    const result = await db
  .select({
    id: Budgets.id,
    name: Budgets.name,
    amount: Budgets.amount,
    icon: Budgets.icon,
    createdBy: Budgets.createdBy,

    totalSpend: sql`COALESCE(SUM(${Expenses.amount}), 0)`.mapWith(Number),
    totalItem: sql`COUNT(${Expenses.id})`.mapWith(Number),
  })
  .from(Budgets)
  .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
  .where(eq(Budgets.createdBy, userEmail))
  .groupBy(
    Budgets.id,
    Budgets.name,
    Budgets.amount,
    Budgets.icon,
    Budgets.createdBy
  );

    
} 
 catch (err) {
    console.error("API /api/budgets error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}*/
import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Budgets, Expenses } from "@/utils/schema";
import { eq, sql } from "drizzle-orm";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const userEmail = url.searchParams.get("email") || "";

    const result = await db
      .select({
        id: Budgets.id,
        name: Budgets.name,
        amount: Budgets.amount,
        icon: Budgets.icon,
        createdBy: Budgets.createdBy,

        totalSpend: sql`COALESCE(SUM(${Expenses.amount}), 0)`.mapWith(Number),
        totalItem: sql`COUNT(${Expenses.id})`.mapWith(Number),
      })
      .from(Budgets)
      .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
      .where(eq(Budgets.createdBy, userEmail))
      .groupBy(
        Budgets.id,
        Budgets.name,
        Budgets.amount,
        Budgets.icon,
        Budgets.createdBy
      );

    return NextResponse.json(result);
  } catch (err) {
    console.error("API ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


