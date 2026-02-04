"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import LeaveStats from "@/Components/Leave/LeaveStats";

export default function LeaveOverview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Management"
        subtitle="Overview of employee leaves"
      />

      <LeaveStats />
    </div>
  );
}
