import { getDb, saveDb } from "./db";

const SEED_JOBS = [
  // Creative & Design
  { title: "Senior Experience Designer", team: "Creative & Design", location: "Paris, France", description: "Craft immersive brand experiences across physical and digital touchpoints." },
  { title: "Art Director", team: "Creative & Design", location: "Tokyo, Japan", description: "Lead visual direction for campaigns and brand identity projects." },
  { title: "Motion Designer", team: "Creative & Design", location: "Saigon, Vietnam", description: "Create captivating motion graphics and animated content." },
  { title: "3D Artist", team: "Creative & Design", location: "Shanghai, China", description: "Design stunning 3D visuals for immersive experiences." },
  { title: "Visual Designer", team: "Creative & Design", location: "Paris, France", description: "Shape the visual language across all brand outputs." },

  // Production
  { title: "Senior Producer", team: "Production", location: "Paris, France", description: "Oversee end-to-end delivery of creative projects." },
  { title: "Executive Producer", team: "Production", location: "Tokyo, Japan", description: "Lead large-scale productions and client relationships." },
  { title: "Production Coordinator", team: "Production", location: "Saigon, Vietnam", description: "Coordinate schedules, budgets, and resources across projects." },
  { title: "Post-Production Supervisor", team: "Production", location: "Shanghai, China", description: "Manage post-production workflows and quality." },

  // Strategy
  { title: "Brand Strategist", team: "Strategy", location: "Paris, France", description: "Develop brand positioning and creative strategies." },
  { title: "Cultural Strategist", team: "Strategy", location: "Tokyo, Japan", description: "Identify cultural trends and translate them into brand opportunities." },
  { title: "Content Strategist", team: "Strategy", location: "Saigon, Vietnam", description: "Define content frameworks and storytelling approaches." },

  // Technology
  { title: "Creative Technologist", team: "Technology", location: "Paris, France", description: "Bridge creative vision and technical execution." },
  { title: "Frontend Developer", team: "Technology", location: "Saigon, Vietnam", description: "Build interactive web experiences and microsites." },
  { title: "WebGL / Three.js Developer", team: "Technology", location: "Shanghai, China", description: "Develop real-time 3D web experiences." },
  { title: "Full-Stack Developer", team: "Technology", location: "Tokyo, Japan", description: "Build and maintain platforms and internal tools." },

  // Business Development
  { title: "Business Development Manager", team: "Business Development", location: "Shanghai, China", description: "Grow client portfolio and identify new opportunities." },
  { title: "Partnerships Lead", team: "Business Development", location: "Paris, France", description: "Build strategic partnerships with brands and platforms." },
  { title: "Account Manager", team: "Business Development", location: "Tokyo, Japan", description: "Nurture client relationships and drive project success." },

  // Operations & People
  { title: "Head of People & Culture", team: "Operations & People", location: "Paris, France", description: "Shape company culture and talent strategy." },
  { title: "Studio Manager", team: "Operations & People", location: "Saigon, Vietnam", description: "Ensure smooth day-to-day studio operations." },
  { title: "Finance & Operations Analyst", team: "Operations & People", location: "Tokyo, Japan", description: "Support financial planning and operational efficiency." },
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
