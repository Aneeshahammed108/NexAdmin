function HourCard({ label, value, icon, bg }) {
  return (
    <div className="flex items-center gap-4 bg-white border rounded-xl p-4">
      <div
        className={`h-10 w-10 flex items-center justify-center rounded-lg text-white ${bg}`}
      >
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-lg font-semibold text-gray-900">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function HoursStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      <HourCard
        label="Today"
        value="3.45 hrs"
        icon="⏱️"
        bg="bg-blue-600"
      />

      <HourCard
        label="This Week"
        value="28.30 hrs"
        icon="📅"
        bg="bg-emerald-600"
      />

      <HourCard
        label="This Month"
        value="124.00 hrs"
        icon="📊"
        bg="bg-purple-600"
      />

      <HourCard
        label="Overtime"
        value="12.50 hrs"
        icon="⚡"
        bg="bg-orange-500"
      />
    </div>
  );
}
