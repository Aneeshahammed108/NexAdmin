"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import PageHeader from "@/Components/Layout/PageHeader";
import ProfileTabs from "@/Components/Employees/ProfileTabs";
import AttendanceTab from "@/Components/Employees/AttendanceTab";
import LeaveTab from "@/Components/Employees/LeaveTab";
import PayrollTab from "@/Components/Employees/PayrollTab";
import { employees } from "@/Data/employees";

export default function EmployeeProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Attendance");

  const employee = employees.find(
    (emp) => String(emp.id) === String(id)
  );

  if (!employee) {
    return (
      <div className="p-6 text-red-500">
        Employee not found
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Profile"
        subtitle={employee.name}
      />

      {/* Profile Header */}
      <div className="bg-white rounded-lg border p-6 flex gap-6">
        <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
          {employee.name.charAt(0)}
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            {employee.name}
          </h2>
          <p className="text-gray-500">
            {employee.designation} · {employee.department}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <ProfileTabs
        active={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab Content */}
      {activeTab === "Attendance" && (
        <AttendanceTab employee={employee} />
      )}

      {activeTab === "Leave" && <LeaveTab />}

      {activeTab === "Payroll" && <PayrollTab />}
    </div>
  );
}
