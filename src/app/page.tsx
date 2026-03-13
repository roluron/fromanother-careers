import { getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";
import { Job } from "@/types/job";
import JobList from "@/components/JobList";

export const dynamic = "force-dynamic";

interface TeamGroup {
  team: string;
  count: number;
  jobs: Job[];
}

async function getJobData() {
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

  const teamGroups: TeamGroup[] = teams.map((team) => {
    const teamJobs = jobs.filter((j) => j.team === team);
    return { team, count: teamJobs.length, jobs: teamJobs };
  });

  return { teamGroups, teams, locations };
}

export default async function CareersPage() {
  const { teamGroups, teams, locations } = await getJobData();

  return (
    <div className="bg-[var(--color-background)] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Hero section with title + filters */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-16 pt-12">
          <h1 className="text-[52px] md:text-[64px] leading-[1.05] font-normal tracking-[-0.02em] text-[var(--color-foreground)] font-ivory-mono">
            Join our<br />team
          </h1>

          <JobList
            teamGroups={teamGroups}
            teams={teams}
            locations={locations}
            mode="filters"
          />
        </div>

        {/* Column headers — exact 3-col grid matching Anthropic */}
        <div className="hidden md:grid grid-cols-[34%_33%_1fr] border-b border-[var(--color-border)] pb-3">
          <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--color-muted)]">Team</span>
          <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--color-muted)]">Role</span>
          <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--color-muted)]">Location</span>
        </div>
        <div className="md:hidden border-b border-[var(--color-border)] pb-3">
          <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--color-muted)]">Team</span>
        </div>

        {/* Job listing accordion */}
        <JobList
          teamGroups={teamGroups}
          teams={teams}
          locations={locations}
          mode="list"
        />

        <div className="h-24" />
      </div>
    </div>
  );
}
