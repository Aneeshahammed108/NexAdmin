import { leaveRequests } from "@/Data/leaveData";
import LeaveStatusBadge from "./LeaveStatusBadge";

export default function LeaveTable() {
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="p-4">Employee</th>
            <th>Type</th>
            <th>Duration</th>
            <th>Days</th>
            <th>Status</th>
            <th className="text-right p-4">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {leaveRequests.map((leave) => (
            <tr key={leave.id} className="hover:bg-gray-50">
              <td className="p-4">{leave.employee}</td>
              <td>{leave.type}</td>
              <td>{leave.from} → {leave.to}</td>
              <td>{leave.days}</td>
              <td>
                <LeaveStatusBadge status={leave.status} />
              </td>
              <td className="text-right p-4 space-x-2">
                <button className="text-green-600 hover:underline">
                  Approve
                </button>
                <button className="text-red-600 hover:underline">
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
