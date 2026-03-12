import { getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";
import { Job } from "@/types/job";
import JobList from "@/components/JobList";

export const dynamic = "force-dynamic";

async function getJobs() {
  await seedDatabase();
  const db = await getDb();

  const jobsResult = db.exec("SELECT * FROM jobs ORDER BY team, title");
  const jobs: Job[] = [];
  if (jobsResult[0]) {
    const columns = jobsResult[0].columns;
    for (const row of jobsResult[0].values) {
      jobs.push(Object.fromEntries(columns.map((col, i) => [col, row[i]])) as unknown as Job);
    }
  }

  const teamsResult = db.exec("SELECT DISTINCT team FROM jobs ORDER BY team");
  const teams = teamsResult[0]?.values.map((v) => v[0] as string) ?? [];

  const locationsResult = db.exec("SELECT DISTINCT location FROM jobs ORDER BY location");
  const locations = locationsResult[0]?.values.map((v) => v[0] as string) ?? [];

  return { jobs, teams, locations };
}

export default async function CareersPage() {
  const { jobs, teams, locations } = await getJobs();

  return (
    <div className="bg-white">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="mb-12">
          <p className="text-sm font-medium text-amber-600 mb-2 tracking-wide uppercase">Careers</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">
            Join our team
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            We&apos;re building the future, and we need exceptional people to help us get there.
            Explore our open roles below.
          </p>
        </div>

        <JobList initialJobs={jobs} initialTeams={teams} initialLocations={locations} />
      </section>
    </div>
  );
}
