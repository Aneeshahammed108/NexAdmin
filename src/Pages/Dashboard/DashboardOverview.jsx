"use client";

import { useEffect, useState } from "react";

import PageHeader from "@/Components/Layout/PageHeader";
import StatCard from "@/Components/UI/StatCard";

/* Existing Dashboard Widgets (UNCHANGED) */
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

/* Filters */
import DashboardFilters from "@/Components/Dashboard/DashboardFilters";
import { dashboardAnalytics } from "@/Data/dashboardAnalytics";

/* ---------------- Skeleton Components ---------------- */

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

/* ---------------- Page ---------------- */

export default function DashboardOverview() {
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    from: "",
    to: "",
    department: "All",
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const analyticsData =
    dashboardAnalytics[filters.department] ||
    dashboardAnalytics.All;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your HR system"
      />

      {/* Filters */}
      <DashboardFilters
        filters={filters}
        onChange={setFilters}
      />

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ================= LEFT COLUMN ================= */}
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

        {/* ================= RIGHT COLUMN ================= */}
        <div className="lg:col-span-2 space-y-8">
          {/* ✅ MAIN KPI BOXES (ONLY THESE REMAIN) */}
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
                  value={analyticsData.employees.total}
                  href="/dashboard/kpi/employees"
                />

                <StatCard
                  title="Present Today"
                  value={analyticsData.attendance.todayPresent}
                  href="/dashboard/kpi/attendance"
                />

                <StatCard
                  title="On Leave"
                  value={analyticsData.leave.pending}
                  href="/dashboard/kpi/leave"
                />

                <StatCard
                  title="Payroll This Month"
                  value={`₹${analyticsData.payroll.thisMonth.toLocaleString()}`}
                  href="/dashboard/kpi/payroll"
                />

              </>
            )}
          </div>

          {/* Content Sections (UNCHANGED) */}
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