"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import { leaveHistory } from "@/Data/leaveHistory";

const statusStyles = {
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

export default function LeaveHistory() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Leave History"
        subtitle="Previously applied leave records"
      />

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                Employee
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                Leave Type
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                From
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                To
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                Days
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-600">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {leaveHistory.map((leave) => (
              <tr key={leave.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">
                  {leave.employee}
                </td>
                <td className="px-6 py-4">
                  {leave.type}
                </td>
                <td className="px-6 py-4">
                  {leave.from}
                </td>
                <td className="px-6 py-4">
                  {leave.to}
                </td>
                <td className="px-6 py-4">
                  {leave.days}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusStyles[leave.status]
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
