"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import PayrollAnalyticsStats from "@/Components/Payroll/PayrollAnalyticsStats";
import PayrollTrendChart from "@/Components/Payroll/PayrollTrendChart";
import DepartmentPayrollChart from "@/Components/Payroll/DepartmentPayrollChart";
import SalaryDistributionChart from "@/Components/Payroll/SalaryDistributionChart";

export default function PayrollAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll Analytics"
        subtitle="Insights into salary & payroll trends"
      />

      <PayrollAnalyticsStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PayrollTrendChart />
        <DepartmentPayrollChart />
      </div>

      <SalaryDistributionChart />
    </div>
  );
}
