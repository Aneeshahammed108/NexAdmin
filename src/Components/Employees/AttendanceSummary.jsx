export default function AttendanceSummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Stat title="Present Days" value="96" />
      <Stat title="Absent Days" value="4" />
      <Stat title="Leaves Taken" value="12" />
      <Stat title="Late Entries" value="6" />
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="bg-white rounded-lg border p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold text-gray-900 mt-1">
        {value}
      </p>
    </div>
  );
}
