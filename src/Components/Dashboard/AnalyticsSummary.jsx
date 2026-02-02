"use client";

import Link from "next/link";
import MiniLineChart from "./MiniLineChart";

export default function AnalyticsSummary({ data }) {
  const { employees, attendance, leave, payroll } = data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <Kpi
        title="Employees"
        value={employees.total}
        subtitle={`Active: ${employees.active} · New: ${employees.newThisMonth}`}
        href="/employees"
      />

      <Kpi
        title="Today Attendance"
        value={attendance.todayPresent}
        subtitle={`Absent: ${attendance.todayAbsent} · Late: ${attendance.todayLate}`}
        href="/attendance/daily"
      >
        <MiniLineChart data={attendance.weeklyTrend} />
      </Kpi>

      <Kpi
        title="Leave Requests"
        value={leave.pending}
        subtitle={`Approved: ${leave.approved}`}
        href="/leave/requests"
      />

      <Kpi
        title="Payroll (This Month)"
        value={`₹${(payroll.thisMonth / 1000).toFixed(0)}k`}
        subtitle={`Last: ₹${(payroll.lastMonth / 1000).toFixed(0)}k`}
        href="/payroll"
      />
    </div>
  );
}

function Kpi({
  title,
  value,
  subtitle,
  href,
  children,
}) {
  return (
    <Link
      href={href}
      className="group bg-white border rounded-xl p-4 space-y-2 hover:shadow-md transition"
    >
      <p className="text-sm text-gray-500 group-hover:text-blue-600">
        {title}
      </p>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
      {children && <div>{children}</div>}
    </Link>
  );
}
