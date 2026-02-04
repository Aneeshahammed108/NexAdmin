export const ROLE_ACCESS = {
  Admin: [
    "dashboard",
    "employees",
    "attendance",
    "leave",
    "payroll",
    "salary",
    "reports",
    "settings",
  ],

  HR: [
    "dashboard",
    "employees",
    "attendance",
    "leave",
    "payroll",
    "salary",
  ],

  Manager: [
    "dashboard",
    "employees:view",
    "attendance",
    "leave:view",
  ],
};

export function hasAccess(role, permission) {
  const permissions = ROLE_ACCESS[role] || [];
  return permissions.includes(permission);
}
