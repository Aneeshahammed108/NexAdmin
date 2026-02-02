"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import SalaryStats from "@/Components/Salary/SalaryStats";
import SalaryStructureTable from "@/Components/Salary/SalaryStructureTable";

export default function SalaryStructure() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Salary Structure"
        subtitle="Company-wide salary components"
      />

      <SalaryStats />
      <SalaryStructureTable />
    </div>
  );
}
