"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/Components/Layout/PageHeader";

export default function KPIDetailPage() {
  const { type } = useParams();

  const titles = {
    employees: "Employee Overview",
    attendance: "Attendance Analytics",
    leave: "Leave Breakdown",
    payroll: "Payroll Analysis",
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={titles[type] || "KPI Details"}
        subtitle="Detailed drill-down analytics"
      />

      <div className="bg-white rounded-2xl border p-6 shadow-sm">
        <p className="text-gray-600">
          Detailed charts and tables for <b>{type}</b> KPI will be shown here.
        </p>
      </div>
    </div>
  );
}
