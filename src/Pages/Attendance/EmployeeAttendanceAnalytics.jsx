"use client";

import { useState } from "react";
import PageHeader from "@/Components/Layout/PageHeader";
import EmployeeAttendanceLineChart from "@/Components/Attendance/EmployeeAttendanceLineChart";
import EmployeeAttendancePieChart from "@/Components/Attendance/EmployeeAttendancePieChart";
import { employeeAttendanceAnalytics } from "@/Data/employeeAttendanceAnalytics";

export default function EmployeeAttendanceAnalytics() {
  const employees = employeeAttendanceAnalytics.employees;
  const [selectedId, setSelectedId] = useState(
    employees[0].id
  );

  const selectedEmployee = employees.find(
    (e) => e.id === selectedId
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Attendance Analytics"
        subtitle="Attendance insights per employee"
      />

      {/* Employee Selector */}
      <div className="bg-white border rounded-lg p-4 max-w-sm">
        <label className="text-sm text-gray-500">
          Select Employee
        </label>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(Number(e.target.value))}
          className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
        >
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name}
            </option>
          ))}
        </select>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EmployeeAttendanceLineChart
            trend={selectedEmployee.trend}
          />
        </div>
        <EmployeeAttendancePieChart
          summary={selectedEmployee.summary}
        />
      </div>
    </div>
  );
}
