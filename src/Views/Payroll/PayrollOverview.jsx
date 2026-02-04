"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import PayrollStats from "@/Components/Payroll/PayrollStats";
import PayrollTable from "@/Components/Payroll/PayrollTable";

export default function PayrollOverview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll"
        subtitle="Monthly payroll processing overview"
      />

      <PayrollStats />
      <PayrollTable />
    </div>
  );
}
