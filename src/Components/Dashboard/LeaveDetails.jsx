export default function LeaveDetails() {
  return (
    <div className="bg-white rounded-xl border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Leave Details
        </h3>

        <button className="text-sm border rounded-lg px-3 py-1.5 text-gray-600 hover:bg-gray-50">
          2026
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Stats */}
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-gray-700">
              <strong>1254</strong> on time
            </span>
          </li>

          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500"></span>
            <span className="text-gray-700">
              <strong>32</strong> Late Attendance
            </span>
          </li>

          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500"></span>
            <span className="text-gray-700">
              <strong>658</strong> Work From Home
            </span>
          </li>

          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
            <span className="text-gray-700">
              <strong>14</strong> Absent
            </span>
          </li>

          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500"></span>
            <span className="text-gray-700">
              <strong>68</strong> Sick Leave
            </span>
          </li>
        </ul>

        {/* Donut (CSS only) */}
        <div className="flex justify-center">
          <div className="relative h-40 w-40 rounded-full bg-gray-100">
            <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-700 text-center">
                Leave<br />Stats
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
        <span className="inline-flex items-center justify-center h-5 w-5 rounded bg-orange-500 text-white text-xs">
          ✓
        </span>
        Better than <strong>85%</strong> of Employees
      </div>
    </div>
  );
}
