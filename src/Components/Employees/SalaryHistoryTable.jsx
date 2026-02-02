export default function SalaryHistoryTable({ history }) {
  return (
    <div className="bg-white border rounded-xl overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3 text-left">
              Year
            </th>
            <th>Salary</th>
            <th>Reason</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {history.map((item, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">
                {item.year}
              </td>
              <td className="font-semibold">
                ₹{item.salary}
              </td>
              <td>{item.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
