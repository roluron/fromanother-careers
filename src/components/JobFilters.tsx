"use client";

interface JobFiltersProps {
  teams: string[];
  locations: string[];
  selectedTeam: string;
  selectedLocation: string;
  onTeamChange: (team: string) => void;
  onLocationChange: (location: string) => void;
}

export default function JobFilters({
  teams,
  locations,
  selectedTeam,
  selectedLocation,
  onTeamChange,
  onLocationChange,
}: JobFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <select
        value={selectedTeam}
        onChange={(e) => onTeamChange(e.target.value)}
        className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent cursor-pointer"
      >
        <option value="">All Teams</option>
        {teams.map((team) => (
          <option key={team} value={team}>
            {team}
          </option>
        ))}
      </select>

      <select
        value={selectedLocation}
        onChange={(e) => onLocationChange(e.target.value)}
        className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent cursor-pointer"
      >
        <option value="">All Offices</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>
    </div>
  );
}
