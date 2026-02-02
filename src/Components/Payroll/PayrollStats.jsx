import StatCard from "@/Components/UI/StatCard";
import { payrollSummary } from "@/Data/payrollData";

export default function PayrollStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Employees"
        value={payrollSummary.totalEmployees}
      />
      <StatCard
        title="Total Payout"
        value={`₹${payrollSummary.totalPayout.toLocaleString()}`}
      />
      <StatCard
        title="Average Salary"
        value={`₹${payrollSummary.averageSalary}`}
      />
      <StatCard
        title="Processed"
        value={payrollSummary.processed}
      />
    </div>
  );
}
