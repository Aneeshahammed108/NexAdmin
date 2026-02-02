"use client";

import Link from "next/link";
import { CheckCircle, XCircle, Clock } from "lucide-react";

export default function AttendanceTable({ data }) {
  return (
    <table className="min-w-full divide-y">
      <thead className="bg-gray-50">
        <tr>
          <Th>Employee</Th>
          <Th>Department</Th>
          <Th>Check In</Th>
          <Th>Check Out</Th>
          <Th>Status</Th>
          <Th>Profile</Th>
        </tr>
      </thead>

      <tbody className="divide-y">
        {data.map((emp) => (
          <tr key={emp.id} className="hover:bg-gray-50">
            <Td className="font-medium">{emp.name}</Td>
            <Td>{emp.department}</Td>
            <Td>{emp.checkIn || "-"}</Td>
            <Td>{emp.checkOut || "-"}</Td>
            <Td>
              <StatusBadge status={emp.status} />
            </Td>
            <Td>
              <Link
                href={`/employees/${emp.id}`}
                className="text-blue-600 hover:underline"
              >
                View
              </Link>
            </Td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StatusBadge({ status }) {
  if (status === "Present") {
    return (
      <span className="inline-flex items-center gap-1 text-green-600">
        <CheckCircle size={14} /> Present
      </span>
    );
  }

  if (status === "Late") {
    return (
      <span className="inline-flex items-center gap-1 text-yellow-600">
        <Clock size={14} /> Late
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-red-600">
      <XCircle size={14} /> Absent
    </span>
  );
}

function Th({ children }) {
  return (
    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
      {children}
    </th>
  );
}

function Td({ children, className = "" }) {
  return (
    <td className={`px-6 py-4 text-sm ${className}`}>
      {children}
    </td>
  );
}
