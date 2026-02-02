"use client";

import Link from "next/link";

export default function MonthlyAttendanceTable({ data }) {
  return (
    <table className="min-w-full divide-y">
      <thead className="bg-gray-50">
        <tr>
          <Th>Employee</Th>
          <Th>Department</Th>
          <Th>Present</Th>
          <Th>Absent</Th>
          <Th>Late</Th>
          <Th>Total Days</Th>
          <Th>Profile</Th>
        </tr>
      </thead>

      <tbody className="divide-y">
        {data.map((emp) => (
          <tr key={emp.id} className="hover:bg-gray-50">
            <Td className="font-medium">{emp.name}</Td>
            <Td>{emp.department}</Td>
            <Td className="text-green-600">{emp.present}</Td>
            <Td className="text-red-600">{emp.absent}</Td>
            <Td className="text-yellow-600">{emp.late}</Td>
            <Td>{emp.total}</Td>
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
