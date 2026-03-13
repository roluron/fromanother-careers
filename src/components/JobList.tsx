"use client";

import { useState, useMemo } from "react";
import { Job } from "@/types/job";

interface TeamGroup {
  team: string;
  count: number;
  jobs: Job[];
}

interface JobListProps {
  teamGroups: TeamGroup[];
  teams: string[];
  locations: string[];
  mode: "filters" | "list";
}

export default function JobList({ teamGroups, teams, locations, mode }: JobListProps) {
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedTeams, setExpandedTeams] = useState<Set<string>>(new Set());

  const filteredGroups = useMemo(() => {
    return teamGroups
      .map((group) => {
        let filteredJobs = group.jobs;

        if (selectedTeam && group.team !== selectedTeam) {
          return { ...group, jobs: [], count: 0 };
        }

        if (selectedLocation) {
          filteredJobs = filteredJobs.filter((j) => j.location === selectedLocation);
        }

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filteredJobs = filteredJobs.filter(
            (j) => j.title.toLowerCase().includes(q) || j.team.toLowerCase().includes(q)
          );
        }

        return { ...group, jobs: filteredJobs, count: filteredJobs.length };
      })
      .filter((group) => group.count > 0);
  }, [teamGroups, selectedTeam, selectedLocation, searchQuery]);

  const toggleTeam = (team: string) => {
    setExpandedTeams((prev) => {
      const next = new Set(prev);
      if (next.has(team)) {
        next.delete(team);
      } else {
        next.add(team);
      }
      return next;
    });
  };

  // Filters mode
  if (mode === "filters") {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="h-[48px] px-4 pr-10 border border-[var(--color-border)] rounded-full text-[14px] text-[var(--color-foreground)] bg-transparent hover:border-[var(--color-foreground)]/30 focus:outline-none focus:border-[var(--color-foreground)]/50 cursor-pointer min-w-[160px]"
        >
          <option value="">All Teams</option>
          {teams.map((team) => (
            <option key={team} value={team}>{team}</option>
          ))}
        </select>

        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="h-[48px] px-4 pr-10 border border-[var(--color-border)] rounded-full text-[14px] text-[var(--color-foreground)] bg-transparent hover:border-[var(--color-foreground)]/30 focus:outline-none focus:border-[var(--color-foreground)]/50 cursor-pointer min-w-[160px]"
        >
          <option value="">All Offices</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search roles"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-[48px] pl-10 pr-4 border border-[var(--color-border)] rounded-full text-[14px] text-[var(--color-foreground)] bg-transparent hover:border-[var(--color-foreground)]/30 focus:outline-none focus:border-[var(--color-foreground)]/50 min-w-[180px] placeholder:text-[var(--color-muted)]"
          />
        </div>
      </div>
    );
  }

  // List mode - accordion with smooth animation
  return (
    <div>
      {filteredGroups.map((group) => {
        const isExpanded = expandedTeams.has(group.team);

        return (
          <div key={group.team} className="border-b border-[var(--color-border)]">
            {/* Team header row — full width, team name left, count+icon right */}
            <button
              onClick={() => toggleTeam(group.team)}
              className="w-full flex items-center justify-between py-6 text-left hover:opacity-70 transition-opacity cursor-pointer"
            >
              <h2 className="text-[20px] md:text-[22px] font-semibold text-[var(--color-foreground)] tracking-[-0.01em]">
                {group.team}
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-[14px] text-[var(--color-muted)]">
                  {group.count} Open {group.count === 1 ? "Role" : "Roles"}
                </span>
                <div className="w-6 h-6 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path
                      d="M8 3V13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="origin-center transition-transform duration-300 ease-out"
                      style={{ transform: isExpanded ? "scaleY(0)" : "scaleY(1)" }}
                    />
                  </svg>
                </div>
              </div>
            </button>

            {/* Animated accordion content */}
            <div className={`accordion-content ${isExpanded ? "expanded" : ""}`}>
              <div className="accordion-inner">
                <div className="pb-4">
                  {group.jobs.map((job, idx) => (
                    <div
                      key={job.id}
                      className="border-t border-[var(--color-border)]/50 py-4"
                    >
                      {/* Desktop: 3-column grid aligned with TEAM / ROLE / LOCATION headers */}
                      <div
                        className="hidden md:grid grid-cols-[34%_33%_1fr] items-center"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          transform: isExpanded ? "translateY(0)" : "translateY(-8px)",
                          transition: `opacity 0.3s ease ${idx * 0.04}s, transform 0.3s ease ${idx * 0.04}s`,
                        }}
                      >
                        {/* Empty team column */}
                        <div />

                        {/* Role title — aligned under ROLE header */}
                        <div className="text-[15px] text-[var(--color-foreground)]">
                          {job.title}
                        </div>

                        {/* Location + Apply — aligned under LOCATION header */}
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] text-[var(--color-muted)]">
                            {job.location}
                          </span>
                          <a
                            href="#"
                            className="inline-flex items-center gap-1.5 text-[14px] text-[var(--color-foreground)] hover:opacity-70 transition-opacity whitespace-nowrap border border-[var(--color-border)] rounded-full px-4 py-1.5"
                          >
                            Apply
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </a>
                        </div>
                      </div>

                      {/* Mobile: stacked layout */}
                      <div
                        className="md:hidden flex flex-col gap-2"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          transform: isExpanded ? "translateY(0)" : "translateY(-8px)",
                          transition: `opacity 0.3s ease ${idx * 0.04}s, transform 0.3s ease ${idx * 0.04}s`,
                        }}
                      >
                        <div className="text-[15px] text-[var(--color-foreground)]">
                          {job.title}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] text-[var(--color-muted)]">
                            {job.location}
                          </span>
                          <a
                            href="#"
                            className="inline-flex items-center gap-1.5 text-[14px] text-[var(--color-foreground)] hover:opacity-70 transition-opacity whitespace-nowrap border border-[var(--color-border)] rounded-full px-4 py-1.5"
                          >
                            Apply
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {filteredGroups.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-[16px] text-[var(--color-muted)]">No roles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
