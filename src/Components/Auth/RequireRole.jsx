"use client";

import { useAuth } from "@/Context/AuthContext";

export default function RequireRole({ roles, children }) {
  const user = useAuth();

  if (!roles.includes(user.role)) {
    return (
      <div className="bg-white border rounded-xl p-6 text-center">
        <h2 className="text-lg font-semibold text-red-600">
          Access Denied
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          You do not have permission to view this page.
        </p>
      </div>
    );
  }

  return children;
}
