import StatCard from "@/Components/UI/StatCard";

export default function SalarySummaryCard({ salary }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="CTC" value={`₹${salary.ctc}`} />
      <StatCard title="Basic" value={`₹${salary.basic}`} />
      <StatCard title="HRA" value={`₹${salary.hra}`} />
      <StatCard title="Net Salary" value={`₹${salary.net}`} />
    </div>
  );
}
