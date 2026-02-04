"use client";

import PageHeader from "@/Components/Layout/PageHeader";
import LeaveAnalyticsStats from "@/Components/Leave/LeaveAnalyticsStats";
import LeaveStatusChart from "@/Components/Leave/LeaveStatusChart";
import LeaveTypeChart from "@/Components/Leave/LeaveTypeChart";

export default function LeaveAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Analytics"
        subtitle="Insights into employee leave patterns"
      />

      <LeaveAnalyticsStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LeaveTypeChart />
        <LeaveStatusChart />
      </div>
    </div>
  );
}
