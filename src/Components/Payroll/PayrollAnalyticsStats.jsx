import StatCard from "@/Components/UI/StatCard";
import { payrollAnalytics } from "@/Data/payrollAnalytics";

export default function PayrollAnalyticsStats() {
  const { summary } = payrollAnalytics;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Payroll"
        value={`₹${summary.totalPayroll.toLocaleString()}`}
      />
      <StatCard
        title="Avg Salary"
        value={`₹${summary.averageSalary.toLocaleString()}`}
      />
      <StatCard
        title="Highest Salary"
        value={`₹${summary.highestSalary.toLocaleString()}`}
      />
      <StatCard
        title="Lowest Salary"
        value={`₹${summary.lowestSalary.toLocaleString()}`}
      />
    </div>
  );
}
