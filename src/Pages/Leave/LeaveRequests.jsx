"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import LeaveTable from "@/Components/Leave/LeaveTable";
import RequireRole from "@/Components/Auth/RequireRole";

export default function LeaveRequests() {
  return (
    <RequireRole roles={["Admin", "HR"]}>
      <div className="space-y-6">
        <PageHeader
          title="Leave Requests"
          subtitle="Approve or reject leave applications"
        />

        <LeaveTable />
      </div>
    </RequireRole>
  );
}


