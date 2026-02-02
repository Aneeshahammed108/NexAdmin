export default function ProfileInfo() {
  return (
    <div className="bg-white rounded-lg border p-6">
      <h3 className="text-lg font-semibold mb-4">
        Employee Information
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
        <Info label="Employee ID" value="EMP-1024" />
        <Info label="Department" value="Design" />
        <Info label="Designation" value="Senior Product Designer" />
        <Info label="Joining Date" value="15 Jan 2024" />
        <Info label="Reporting To" value="Douglas Martini" />
        <Info label="Location" value="New York, USA" />
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="font-medium text-gray-900">{value}</p>
    </div>
  );
}
