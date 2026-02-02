"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import MonthlyAttendanceTable from "@/Components/Attendance/MonthlyAttendanceTable";
import { monthlyAttendance } from "@/Data/monthlyAttendance";

export default function MonthlyRecords() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Monthly Attendance"
        subtitle="Employee attendance summary by month"
      />

      {/* Filters + Summary */}
      <div className="bg-white rounded-lg border p-4 flex flex-col md:flex-row gap-4 justify-between">
        {/* Month Picker */}
        <input
          type="month"
          className="border rounded-md px-3 py-2 text-sm max-w-xs"
          defaultValue="2026-01"
        />

        {/* Stats */}
        <div className="flex gap-6 text-sm">
          <Stat label="Present Days" value="20" color="green" />
          <Stat label="Absent Days" value="3" color="red" />
          <Stat label="Late Days" value="4" color="yellow" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-x-auto">
        <MonthlyAttendanceTable data={monthlyAttendance} />
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  const colors = {
    green: "text-green-600",
    red: "text-red-600",
    yellow: "text-yellow-600",
  };

  return (
    <div className="flex flex-col">
      <span className="text-gray-500">{label}</span>
      <span className={`font-semibold ${colors[color]}`}>
        {value}
      </span>
    </div>
  );
}
