"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  PlaneTakeoff,
  Wallet,
  IndianRupee,
  FileBarChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { useAuth } from "@/Context/AuthContext";
import { hasAccess } from "@/Lib/accessControl";

const menu = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    permission: "dashboard",
  },
  {
    title: "Employees",
    icon: Users,
    permission: "employees",
    children: [
      { title: "Employee List", path: "/employees" },
      { title: "Employee Profile", path: "/employees/1" },
    ],
  },
  {
    title: "Attendance",
    icon: CalendarCheck,
    permission: "attendance",
    children: [
      { title: "Daily Attendance", path: "/attendance/daily" },
      { title: "Attendance Records", path: "/attendance/records" },
      { title: "Attendance Analytics", path: "/attendance/analytics" },
      {
        title: "Employee Analytics",
        path: "/attendance/employee-analytics",
      },
    ],
  },
  {
    title: "Leave Management",
    icon: PlaneTakeoff,
    permission: "leave",
    children: [
      { title: "Leave Requests", path: "/leave/requests" },
      { title: "Leave History", path: "/leave/history" },
      { title: "Leave Analytics", path: "/leave/analytics" },
    ],
  },
  {
    title: "Payroll",
    icon: Wallet,
    permission: "payroll",
    children: [
      { title: "Payroll Summary", path: "/payroll" },
      { title: "Payslips", path: "/payroll/payslips" },
      { title: "Payroll Analytics", path: "/payroll/analytics" },
    ],
  },
  {
    title: "Salary",
    icon: IndianRupee,
    permission: "salary",
    children: [
      { title: "Salary Structure", path: "/salary/structure" },
      { title: "Salary History", path: "/salary/history" },
    ],
  },
  {
    title: "Reports",
    icon: FileBarChart,
    permission: "reports",
    children: [
      { title: "Attendance Report", path: "/reports/attendance" },
      { title: "Payroll Report", path: "/reports/payroll" },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    permission: "settings",
    children: [
      { title: "Profile", path: "/settings/profile" },
      { title: "Roles", path: "/settings/roles" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const auth = useAuth();
  const role = auth?.role || "admin";

  const [openMenu, setOpenMenu] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Mobile toggle from Topbar */
  useEffect(() => {
    const toggle = () => setMobileOpen((v) => !v);
    window.addEventListener("sidebar-open", toggle);
    return () =>
      window.removeEventListener("sidebar-open", toggle);
  }, []);

  /* Auto-open submenu */
  useEffect(() => {
    if (!pathname) return;

    if (pathname.startsWith("/employees/")) {
      setOpenMenu("Employees");
      return;
    }

    const parent = menu.find(
      (m) =>
        Array.isArray(m.children) &&
        m.children.some((c) =>
          pathname.startsWith(c.path)
        )
    );

    if (parent) setOpenMenu(parent.title);
  }, [pathname]);

  const isActive = (path) =>
    pathname === path || pathname.startsWith(path + "/");

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen z-50
          transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          bg-white/80 backdrop-blur-xl
          border-r border-gray-200
          shadow-xl
        `}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {!collapsed && (
            <Image
              src="/images/logo.png"
              alt="NexAdmin"
              width={160}
              height={36}
              priority
              className="ml-6"
            />
          )}

          {/* Desktop collapse */}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="hidden lg:flex p-1 rounded-md hover:bg-gray-100 text-gray-600"
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </button>

          {/* ✅ Mobile close button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 text-gray-700"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {menu.map((item) => {
            if (
              item.permission &&
              !hasAccess(role, item.permission)
            )
              return null;

            const Icon = item.icon;
            const open = openMenu === item.title;

            if (!item.children) {
              return (
                <Link
                  key={item.title}
                  href={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition
                    ${isActive(item.path)
                      ? "bg-blue-600 text-white shadow"
                      : "text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  <Icon size={18} />
                  {!collapsed && item.title}
                </Link>
              );
            }

            return (
              <div key={item.title}>
                <button
                  onClick={() =>
                    setOpenMenu(open ? null : item.title)
                  }
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {!collapsed && item.title}
                  </span>
                  {!collapsed && (
                    <span
                      className={`transition-transform ${
                        open ? "rotate-90" : ""
                      }`}
                    >
                      ▶
                    </span>
                  )}
                </button>

                <div
                  className={`ml-10 overflow-hidden transition-all duration-300 ${
                    open ? "max-h-40" : "max-h-0"
                  }`}
                >
                  {item.children.map((sub) => (
                    <Link
                      key={sub.title}
                      href={sub.path}
                      className={`block py-2 text-sm rounded-md transition ${
                        isActive(sub.path)
                          ? "text-blue-600 font-semibold"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 w-full border-t border-gray-200 text-xs text-gray-500 text-center py-2">
          © 2026 NexAdmin
        </div>
      </aside>
    </>
  );
}
