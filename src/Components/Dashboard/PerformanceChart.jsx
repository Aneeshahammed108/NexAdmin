export default function PerformanceChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Performance
          </h3>
          <p className="text-sm text-gray-500">
            Employee performance over time
          </p>
        </div>

        <select className="border rounded-lg px-3 py-1.5 text-sm text-gray-600 focus:outline-none">
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Chart Area (UI-only) */}
      <div className="relative h-48 w-full mb-6">
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-rows-4 border-l border-b">
          <div className="border-t border-dashed border-gray-200"></div>
          <div className="border-t border-dashed border-gray-200"></div>
          <div className="border-t border-dashed border-gray-200"></div>
          <div></div>
        </div>

        {/* Fake line */}
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
            points="0,30 20,22 40,25 60,15 80,18 100,10"
          />
        </svg>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <p className="text-sm text-gray-500">Completed Tasks</p>
          <p className="text-lg font-semibold text-gray-900">
            245
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Pending Tasks</p>
          <p className="text-lg font-semibold text-gray-900">
            32
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Efficiency</p>
          <p className="text-lg font-semibold text-emerald-600">
            92%
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Overdue</p>
          <p className="text-lg font-semibold text-red-500">
            6
          </p>
        </div>
      </div>
    </div>
  );
}
