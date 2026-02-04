"use client";

import { useState } from "react";
import PageHeader from "@/Components/Layout/PageHeader";
import EmployeeTable from "@/Components/Employees/EmployeeTable";
import { employees } from "@/Data/employees";

export default function EmployeeList() {
  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Employees"
        subtitle="Manage your employees"
      />

      {/* Search */}
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <EmployeeTable data={filteredEmployees} />
    </div>
  );
}
