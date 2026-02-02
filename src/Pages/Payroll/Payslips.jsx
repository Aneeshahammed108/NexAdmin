"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import { payrollList } from "@/Data/payrollData";
import PayslipCard from "@/Components/Payroll/PayslipCard";

export default function Payslips() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payslips"
        subtitle="Employee salary slips"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {payrollList.map((pay) => (
          <PayslipCard key={pay.id} data={pay} />
        ))}
      </div>
    </div>
  );
}
