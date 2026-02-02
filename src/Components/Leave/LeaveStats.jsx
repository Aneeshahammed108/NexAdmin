import StatCard from "@/Components/UI/StatCard";
import { leaveStats } from "@/Data/leaveData";

export default function LeaveStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Leaves" value={leaveStats.total} />
      <StatCard title="Pending Requests" value={leaveStats.pending} />
      <StatCard title="Approved" value={leaveStats.approved} />
      <StatCard title="Rejected" value={leaveStats.rejected} />
    </div>
  );
}
