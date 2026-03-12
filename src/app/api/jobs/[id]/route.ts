import { NextRequest, NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { title, team, location, description } = body;

  const db = await getDb();

  const existing = db.exec("SELECT * FROM jobs WHERE id = ?", [Number(id)]);
  if (!existing[0]?.values.length) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  const updates: string[] = [];
  const values: (string | number)[] = [];

  if (title !== undefined) { updates.push("title = ?"); values.push(title); }
  if (team !== undefined) { updates.push("team = ?"); values.push(team); }
  if (location !== undefined) { updates.push("location = ?"); values.push(location); }
  if (description !== undefined) { updates.push("description = ?"); values.push(description); }

  if (updates.length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  updates.push("updated_at = datetime('now')");
  values.push(Number(id));

  db.run(`UPDATE jobs SET ${updates.join(", ")} WHERE id = ?`, values);
  saveDb();

  const result = db.exec("SELECT * FROM jobs WHERE id = ?", [Number(id)]);
  const columns = result[0]?.columns ?? [];
  const vals = result[0]?.values[0] ?? [];
  const job = Object.fromEntries(columns.map((col, i) => [col, vals[i]]));

  return NextResponse.json(job);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await getDb();

  const existing = db.exec("SELECT id FROM jobs WHERE id = ?", [Number(id)]);
  if (!existing[0]?.values.length) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  db.run("DELETE FROM jobs WHERE id = ?", [Number(id)]);
  saveDb();

  return new NextResponse(null, { status: 204 });
}
