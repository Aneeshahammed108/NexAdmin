export default function AttendanceTab({ employee }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Stat label="Present Days" value="20" />
      <Stat label="Absent Days" value="3" />
      <Stat label="Late Entries" value="4" />
      <Stat label="Total Days" value="27" />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white border rounded-lg p-4">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
    </div>
  );
}
