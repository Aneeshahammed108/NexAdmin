"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/Components/Layout/PageHeader";
import { employees } from "@/Data/employees";
import { Mail, Phone, User } from "lucide-react";

export default function EmployeeProfile() {
  const { id } = useParams(); // ✅ ALWAYS AVAILABLE

  const employee = employees.find(
    (emp) => String(emp.id) === String(id)
  );

  if (!employee) {
    return (
      <div className="p-6">
        <PageHeader
          title="Employee Profile"
          subtitle="Employee details"
        />
        <p className="text-red-500">
          Employee not found
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Profile"
        subtitle="Detailed employee information"
      />

      {/* Profile Card */}
      <div className="bg-white rounded-xl border p-6 flex gap-6">
        <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
          {employee.name.charAt(0)}
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-semibold">
            {employee.name}
          </h2>
          <p className="text-gray-500">
            {employee.designation}
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <Info icon={<Mail size={16} />} text={employee.email} />
            <Info icon={<Phone size={16} />} text={employee.phone} />
            <Info
              icon={<User size={16} />}
              text={`Department: ${employee.department}`}
            />
          </div>
        </div>
      </div>

      {/* Job Details */}
      <div className="bg-white rounded-xl border p-6">
        <h3 className="font-semibold mb-4">
          Job Information
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <Meta label="Employee ID" value={employee.id} />
          <Meta label="Status" value={employee.status} />
          <Meta label="Joined On" value={employee.joined} />
          <Meta label="Location" value={employee.location} />
        </div>
      </div>
    </div>
  );
}

function Info({ icon, text }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      {text}
    </div>
  );
}

function Meta({ label, value }) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
