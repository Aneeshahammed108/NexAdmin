export default function AttendanceCard() {
  return (
    <div className="bg-white rounded-xl border p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-500">Attendance</p>
        <p className="text-base font-semibold text-gray-900">
          08:35 AM, 11 Mar 2025
        </p>
      </div>

      {/* Circular Progress */}
      <div className="flex justify-center mb-6">
        <div className="relative h-44 w-44 rounded-full bg-gray-100 flex items-center justify-center">
          {/* Inner Circle */}
          <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center text-center">
            <p className="text-xs text-gray-500">Total Hours</p>
            <p className="text-lg font-semibold text-gray-900">
              5:45:32
            </p>
          </div>

          {/* Fake progress ring */}
          <div className="absolute inset-0 rounded-full border-[10px] border-emerald-500 border-t-gray-200 border-r-gray-200 border-b-gray-200"></div>
        </div>
      </div>

      {/* Production Info */}
      <div className="flex justify-center mb-4">
        <span className="px-3 py-1 rounded-lg bg-gray-900 text-white text-sm">
          Production : 3.45 hrs
        </span>
      </div>

      {/* Punch Info */}
      <p className="text-center text-sm text-gray-500 mb-5">
        Punch In at <span className="font-medium text-gray-900">10:00 AM</span>
      </p>

      {/* Action Button */}
      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 rounded-lg transition">
        Punch Out
      </button>
    </div>
  );
}
