import { NextResponse } from "next/server";
import { seedDatabase } from "@/lib/seed";

export async function POST() {
  const count = await seedDatabase();
  return NextResponse.json({ seeded: count });
}
