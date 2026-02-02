"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import AttendanceTable from "@/Components/Attendance/AttendanceTable";
import { attendanceData } from "@/Data/attendance";

export default function DailyAttendance() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Daily Attendance"
        subtitle="Track employee attendance for today"
      />

      {/* Top Controls */}
      <div className="bg-white rounded-lg border p-4 flex flex-col sm:flex-row gap-4 justify-between">
        <input
          type="date"
          className="border rounded-md px-3 py-2 text-sm"
          defaultValue={new Date().toISOString().split("T")[0]}
        />

        <div className="flex gap-3 text-sm">
          <Stat label="Present" value="96" color="green" />
          <Stat label="Absent" value="12" color="red" />
          <Stat label="Late" value="8" color="yellow" />
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg border">
        <AttendanceTable data={attendanceData} />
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
