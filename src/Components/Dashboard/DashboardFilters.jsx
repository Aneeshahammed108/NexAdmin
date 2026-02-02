"use client";

export default function DashboardFilters({
  filters,
  onChange,
}) {
  return (
    <div className="bg-white border rounded-lg p-4 flex flex-col md:flex-row gap-4 justify-between">
      {/* Date Range */}
      <div className="flex gap-3 items-center">
        <input
          type="date"
          value={filters.from}
          onChange={(e) =>
            onChange({ ...filters, from: e.target.value })
          }
          className="border rounded-md px-3 py-2 text-sm"
        />
        <span className="text-gray-500 text-sm">to</span>
        <input
          type="date"
          value={filters.to}
          onChange={(e) =>
            onChange({ ...filters, to: e.target.value })
          }
          className="border rounded-md px-3 py-2 text-sm"
        />
      </div>

      {/* Department */}
      <select
        value={filters.department}
        onChange={(e) =>
          onChange({
            ...filters,
            department: e.target.value,
          })
        }
        className="border rounded-md px-3 py-2 text-sm max-w-xs"
      >
        <option value="All">All Departments</option>
        <option value="HR">HR</option>
        <option value="Design">Design</option>
        <option value="Engineering">Engineering</option>
      </select>
    </div>
  );
}
