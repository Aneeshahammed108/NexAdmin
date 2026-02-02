"use client";

import Link from "next/link";
import { Eye } from "lucide-react";

export default function EmployeeTable({ data }) {
  return (
    <div className="bg-white rounded-lg border overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-6 py-3 text-left">Employee</th>
            <th className="px-6 py-3 text-left">Role</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-left">Status</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {data.map((emp) => (
            <tr key={emp.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {emp.avatar}
                </div>
                <span className="font-medium">{emp.name}</span>
              </td>

              <td className="px-6 py-4">{emp.role}</td>

              <td className="px-6 py-4 text-gray-600">
                {emp.email}
              </td>

              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    emp.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {emp.status}
                </span>
              </td>

              <td className="px-6 py-4 text-right">
                <Link
                  href={`/employees/${emp.id}`}
                  className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                >
                  <Eye size={16} />
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
