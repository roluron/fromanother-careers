import { NextRequest, NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const team = searchParams.get("team");
  const location = searchParams.get("location");

  const db = await getDb();

  let query = "SELECT * FROM jobs";
  const conditions: string[] = [];
  const params: string[] = [];

  if (team) {
    conditions.push("team = ?");
    params.push(team);
  }
  if (location) {
    conditions.push("location = ?");
    params.push(location);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }
  query += " ORDER BY team, title";

  const stmt = db.prepare(query);
  if (params.length > 0) stmt.bind(params);

  const jobs = [];
  while (stmt.step()) {
    jobs.push(stmt.getAsObject());
  }
  stmt.free();

  const teamsResult = db.exec("SELECT DISTINCT team FROM jobs ORDER BY team");
  const teams = teamsResult[0]?.values.map((v) => v[0] as string) ?? [];

  const locationsResult = db.exec("SELECT DISTINCT location FROM jobs ORDER BY location");
  const locations = locationsResult[0]?.values.map((v) => v[0] as string) ?? [];

  return NextResponse.json({ jobs, teams, locations });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, team, location, description } = body;

  if (!title || !team || !location) {
    return NextResponse.json(
      { error: "title, team, and location are required" },
      { status: 400 }
    );
  }

  const db = await getDb();
  db.run(
    "INSERT INTO jobs (title, team, location, description) VALUES (?, ?, ?, ?)",
    [title, team, location, description || ""]
  );
  saveDb();

  const result = db.exec("SELECT * FROM jobs WHERE id = last_insert_rowid()");
  const columns = result[0]?.columns ?? [];
  const values = result[0]?.values[0] ?? [];
  const job = Object.fromEntries(columns.map((col, i) => [col, values[i]]));

  return NextResponse.json(job, { status: 201 });
}
