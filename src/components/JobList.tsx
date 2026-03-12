"use client";

import { useState, useEffect, useCallback } from "react";
import { Job } from "@/types/job";
import JobFilters from "./JobFilters";
import JobRow from "./JobRow";

interface JobListProps {
  initialJobs: Job[];
  initialTeams: string[];
  initialLocations: string[];
}

interface GroupedJobs {
  [team: string]: Job[];
}

export default function JobList({ initialJobs, initialTeams, initialLocations }: JobListProps) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [teams, setTeams] = useState<string[]>(initialTeams);
  const [locations, setLocations] = useState<string[]>(initialLocations);
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  const fetchJobs = useCallback(async (team: string, location: string) => {
    const params = new URLSearchParams();
    if (team) params.set("team", team);
    if (location) params.set("location", location);

    const res = await fetch(`/api/jobs?${params.toString()}`);
    const data = await res.json();
    setJobs(data.jobs);
    if (!team && !location) {
      setTeams(data.teams);
      setLocations(data.locations);
    }
  }, []);

  useEffect(() => {
    if (selectedTeam || selectedLocation) {
      fetchJobs(selectedTeam, selectedLocation);
    } else {
      setJobs(initialJobs);
    }
  }, [selectedTeam, selectedLocation, fetchJobs, initialJobs]);

  const grouped: GroupedJobs = jobs.reduce((acc: GroupedJobs, job) => {
    if (!acc[job.team]) acc[job.team] = [];
    acc[job.team].push(job);
    return acc;
  }, {});

  const totalCount = jobs.length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <p className="text-sm text-gray-500">
          {totalCount} open {totalCount === 1 ? "role" : "roles"}
        </p>
        <JobFilters
          teams={teams}
          locations={locations}
          selectedTeam={selectedTeam}
          selectedLocation={selectedLocation}
          onTeamChange={setSelectedTeam}
          onLocationChange={setSelectedLocation}
        />
      </div>

      <div className="space-y-10">
        {Object.entries(grouped).map(([team, teamJobs]) => (
          <div key={team}>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-lg font-semibold text-gray-900">{team}</h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {teamJobs.length}
              </span>
            </div>
            <div>
              {teamJobs.map((job) => (
                <JobRow key={job.id} title={job.title} location={job.location as string} />
              ))}
            </div>
          </div>
        ))}

        {Object.keys(grouped).length === 0 && (
          <p className="text-center text-gray-500 py-12">No jobs found matching your filters.</p>
        )}
      </div>
    </div>
  );
}
