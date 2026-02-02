import StatCard from "@/Components/UI/StatCard";
import { leaveAnalytics } from "@/Data/leaveAnalytics";

export default function LeaveAnalyticsStats() {
  const { summary } = leaveAnalytics;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Leaves" value={summary.total} />
      <StatCard title="Approved" value={summary.approved} />
      <StatCard title="Pending" value={summary.pending} />
      <StatCard title="Rejected" value={summary.rejected} />
    </div>
  );
}
