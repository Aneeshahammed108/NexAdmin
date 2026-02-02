import StatCard from "@/Components/UI/StatCard";
import { salaryStats } from "@/Data/salaryData";

export default function SalaryStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Employees"
        value={salaryStats.totalEmployees}
      />
      <StatCard
        title="Avg CTC"
        value={`₹${salaryStats.averageCTC.toLocaleString()}`}
      />
      <StatCard
        title="Highest CTC"
        value={`₹${salaryStats.highestCTC.toLocaleString()}`}
      />
      <StatCard
        title="Lowest CTC"
        value={`₹${salaryStats.lowestCTC.toLocaleString()}`}
      />
    </div>
  );
}
