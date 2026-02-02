import { salaryHistory } from "@/Data/salaryData";

export default function SalaryHistoryTable() {
  return (
    <div className="bg-white border rounded-xl overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3 text-left">Employee</th>
            <th>Previous Salary</th>
            <th>Current Salary</th>
            <th>Effective From</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {salaryHistory.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">
                {item.employee}
              </td>
              <td>₹{item.previous}</td>
              <td className="font-semibold">
                ₹{item.current}
              </td>
              <td>{item.effectiveFrom}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
