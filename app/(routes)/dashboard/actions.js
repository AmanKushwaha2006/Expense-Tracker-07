/*'use server';

import { db } from "../../../utils/dbconfig";
import { Budgets } from "../../../utils/schema";
import { eq } from 'drizzle-orm';

export async function getUserBudgets(email) {
  const result = await db==select().from(Budgets).where(eq(Budgets.createdBy, email));
  return result;
}*/
"use server";

import { db } from "@/utils/dbconfig";
import { Budgets } from "@/utils/schema";

export async function createBudget({ name, amount, icon, createdBy }) {
  try {
    const result = await db
      .insert(Budgets)
      .values({
        name,
        amount,
        icon,
        createdBy,
      })
      .returning({ insertedId: Budgets.id });

    return { success: true, data: result };
  } catch (err) {
    console.error("Error inserting budget:", err);
    return { success: false, error: err.message };
  }
}

