import { getDb, saveDb } from "./db";

const SEED_JOBS = [
  { title: "Senior Full-Stack Engineer", team: "Engineering", location: "San Francisco, CA", description: "Build and maintain core platform features." },
  { title: "Backend Engineer", team: "Engineering", location: "San Francisco, CA", description: "Design scalable backend systems and APIs." },
  { title: "DevOps Engineer", team: "Engineering", location: "Remote", description: "Manage CI/CD pipelines and cloud infrastructure." },
  { title: "Frontend Engineer", team: "Engineering", location: "New York, NY", description: "Create beautiful, performant user interfaces." },
  { title: "Product Manager", team: "Product", location: "San Francisco, CA", description: "Define product strategy and roadmap." },
  { title: "Product Designer", team: "Product", location: "New York, NY", description: "Design intuitive user experiences." },
  { title: "Research Scientist", team: "AI Research", location: "San Francisco, CA", description: "Advance the state of the art in AI." },
  { title: "ML Engineer", team: "AI Research", location: "London, UK", description: "Build and optimize machine learning systems." },
  { title: "Account Executive", team: "Sales", location: "New York, NY", description: "Drive enterprise sales and partnerships." },
  { title: "Sales Development Representative", team: "Sales", location: "Remote", description: "Generate and qualify leads." },
  { title: "Content Marketing Manager", team: "Marketing", location: "San Francisco, CA", description: "Create compelling content to grow the brand." },
  { title: "Growth Lead", team: "Marketing", location: "Remote", description: "Drive user acquisition and retention." },
  { title: "People Operations Lead", team: "Operations", location: "San Francisco, CA", description: "Build a world-class team culture." },
  { title: "Financial Analyst", team: "Finance", location: "San Francisco, CA", description: "Financial planning and analysis." },
  { title: "Security Engineer", team: "Security", location: "San Francisco, CA", description: "Protect systems and ensure compliance." },
];

export async function seedDatabase(): Promise<number> {
  const db = await getDb();
  const result = db.exec("SELECT COUNT(*) as count FROM jobs");
  const count = result[0]?.values[0]?.[0] as number;

  if (count > 0) return 0;

  const stmt = db.prepare(
    "INSERT INTO jobs (title, team, location, description) VALUES (?, ?, ?, ?)"
  );

  for (const job of SEED_JOBS) {
    stmt.run([job.title, job.team, job.location, job.description]);
  }
  stmt.free();
  saveDb();

  return SEED_JOBS.length;
}
