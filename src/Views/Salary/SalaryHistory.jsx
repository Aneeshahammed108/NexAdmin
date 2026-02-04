"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import SalaryHistoryTable from "@/Components/Salary/SalaryHistoryTable";

export default function SalaryHistory() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Salary History"
        subtitle="Employee salary changes over time"
      />

      <SalaryHistoryTable />
    </div>
  );
}
