"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import AttendanceLineChart from "@/Components/Attendance/AttendanceLineChart";
import AttendancePieChart from "@/Components/Attendance/AttendancePieChart";
import { attendanceAnalytics } from "@/Data/attendanceAnalytics";

export default function AttendanceAnalytics() {
  const { summary, trend } = attendanceAnalytics;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Analytics"
        subtitle="Attendance insights and trends"
      />

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          label="Present"
          value={summary.present}
          color="green"
        />
        <SummaryCard
          label="Absent"
          value={summary.absent}
          color="red"
        />
        <SummaryCard
          label="Late"
          value={summary.late}
          color="yellow"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceLineChart data={trend} />
        </div>
        <AttendancePieChart summary={summary} />
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }) {
  const colors = {
    green: "text-green-600",
    red: "text-red-600",
    yellow: "text-yellow-600",
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-2xl font-semibold ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
}
