"use client";

import { useEffect, useState } from "react";

import PageHeader from "@/Components/Layout/PageHeader";
import StatCard from "@/Components/UI/StatCard";

import ProfileCard from "@/Components/Dashboard/ProfileCard";
import AttendanceCard from "@/Components/Dashboard/AttendanceCard";
import TeamMembers from "@/Components/Dashboard/TeamMembers";
import Birthdays from "@/Components/Dashboard/Birthdays";
import Notifications from "@/Components/Dashboard/Notifications";
import Meetings from "@/Components/Dashboard/Meetings";

import LeaveDetails from "@/Components/Dashboard/LeaveDetails";
import HoursStats from "@/Components/Dashboard/HoursStats";
import ProjectsGrid from "@/Components/Dashboard/ProjectsGrid";
import TasksList from "@/Components/Dashboard/TasksList";
import PerformanceChart from "@/Components/Dashboard/PerformanceChart";

import DashboardFilters from "@/Components/Dashboard/DashboardFilters";
import { dashboardAnalytics } from "@/Data/dashboardAnalytics";

/* Skeletons */
function CardSkeleton({ height = "h-32" }) {
  return (
    <div className={`animate-pulse rounded-xl border bg-gray-100 ${height}`} />
  );
}

function StatSkeleton() {
  return (
    <div className="animate-pulse bg-gray-100 border rounded-xl h-24" />
  );
}

export default function DashboardOverview() {
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    department: "All",
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const analytics =
    dashboardAnalytics[filters.department] ||
    dashboardAnalytics.All;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your HR system"
      />

      <DashboardFilters
        filters={filters}
        onChange={setFilters}
      />

      {/* 🔒 STICKY KPI HEADER */}
      <div className="sticky top-16 z-30">
        <div className="bg-white/80 backdrop-blur-xl border rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {loading ? (
              <>
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
              </>
            ) : (
              <>
                <StatCard
                  title="Total Employees"
                  value={analytics.employees.total}
                  href="/dashboard/kpi/employees"
                />
                <StatCard
                  title="Present Today"
                  value={analytics.attendance.todayPresent}
                  href="/dashboard/kpi/attendance"
                />
                <StatCard
                  title="On Leave"
                  value={analytics.leave.pending}
                  href="/dashboard/kpi/leave"
                />
                <StatCard
                  title="Payroll This Month"
                  value={`₹${analytics.payroll.thisMonth.toLocaleString()}`}
                  href="/dashboard/kpi/payroll"
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="space-y-8">
          {loading ? (
            <>
              <CardSkeleton height="h-48" />
              <CardSkeleton height="h-64" />
              <CardSkeleton height="h-56" />
            </>
          ) : (
            <>
              <ProfileCard />
              <AttendanceCard />
              <TeamMembers />
              <Birthdays />
              <Notifications />
              <Meetings />
            </>
          )}
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-2 space-y-8">
          {loading ? (
            <>
              <CardSkeleton height="h-72" />
              <CardSkeleton height="h-40" />
              <CardSkeleton height="h-80" />
              <CardSkeleton height="h-64" />
            </>
          ) : (
            <>
              <LeaveDetails />
              <HoursStats />
              <ProjectsGrid />
              <TasksList />
              <PerformanceChart />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
