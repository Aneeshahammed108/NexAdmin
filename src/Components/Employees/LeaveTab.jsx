export default function LeaveTab() {
  return (
    <div className="bg-white border rounded-lg p-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2">Type</th>
            <th>Status</th>
            <th>Days</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          <tr>
            <td className="py-2">Casual Leave</td>
            <td className="text-green-600">Approved</td>
            <td>2</td>
          </tr>
          <tr>
            <td className="py-2">Sick Leave</td>
            <td className="text-yellow-600">Pending</td>
            <td>1</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
