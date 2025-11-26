import { NextResponse } from "next/server";
import { db } from "@/utils/dbconfig";
import { Budgets } from "@/utils/schema";
import { eq } from "drizzle-orm";

export async function PUT(req) {
  try {
    const body = await req.json();

    const { id, name, amount, icon } = body;

    await db
      .update(Budgets)
      .set({
        name,
        amount,
        icon,
      })
      .where(eq(Budgets.id, Number(id)));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
