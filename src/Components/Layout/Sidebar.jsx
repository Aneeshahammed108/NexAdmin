"use client";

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
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Employees",
    icon: Users,
    children: [{ title: "Employee List", path: "/employees" }],
  },
  {
    title: "Attendance",
    icon: CalendarCheck,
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
    children: [
      { title: "Leave Requests", path: "/leave/requests" },
      { title: "Leave History", path: "/leave/history" },
      {title: "Leave Analytics", path: "/leave/analytics"}
    ],
  },
  {
    title: "Payroll",
    icon: Wallet,
    children: [
      { title: "Payroll Summary", path: "/payroll" },
      { title: "Payslips", path: "/payroll/payslips" },
      {title: "payroll Analytics", path: "/payroll/analytics"},
    ],
  },
  {
    title: "Salary",
    icon: IndianRupee,
    children: [
      { title: "Salary Structure", path: "/salary/structure" },
      { title: "Salary History", path: "/salary/history" },
    ],
  },
  {
    title: "Reports",
    icon: FileBarChart,
    children: [
      { title: "Attendance Report", path: "/reports/attendance" },
      { title: "Payroll Report", path: "/reports/payroll" },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    children: [
      { title: "Profile", path: "/settings/profile" },
      { title: "Roles", path: "/settings/roles" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null);

  // ✅ SAFE auto-open submenu based on route
  useEffect(() => {
    if (!pathname) return;

    // Special case: employee profile pages
    if (pathname.startsWith("/employees/")) {
      setOpenMenu("Employees");
      return;
    }

    const parent = menu.find(
      (m) =>
        m &&
        Array.isArray(m.children) &&
        m.children.some(
          (c) => c?.path && pathname.startsWith(c.path)
        )
    );

    if (parent?.title) {
      setOpenMenu(parent.title);
    }
  }, [pathname]);

  const isActive = (path) =>
    path &&
    (pathname === path ||
      pathname.startsWith(path + "/"));

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r z-40">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b font-bold text-lg">
        NexAdmin
      </div>

      {/* Menu */}
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
        {menu.map((item) => {
          const Icon = item.icon;
          const isOpen = openMenu === item.title;

          // Single link
          if (!item.children) {
            return (
              <Link
                key={item.title}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition
                  ${
                    isActive(item.path)
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            );
          }

          // Parent with submenu
          return (
            <div key={item.title}>
              <button
                onClick={() =>
                  setOpenMenu(
                    isOpen ? null : item.title
                  )
                }
                className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {item.title}
                </span>
                <span className="text-xs">
                  {isOpen ? "▾" : "▸"}
                </span>
              </button>

              {isOpen && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.title}
                      href={sub.path}
                      className={`block px-3 py-2 rounded-md text-sm transition
                        ${
                          isActive(sub.path)
                            ? "bg-blue-500 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 w-full border-t text-xs text-gray-500 text-center py-2">
        © 2026 NexAdmin
      </div>
    </aside>
  );
}
