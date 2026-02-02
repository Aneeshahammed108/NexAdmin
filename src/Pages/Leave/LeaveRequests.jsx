"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import LeaveTable from "@/Components/Leave/LeaveTable";

export default function LeaveRequests() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Requests"
        subtitle="Approve or reject leave applications"
      />

      <LeaveTable />
    </div>
  );
}
