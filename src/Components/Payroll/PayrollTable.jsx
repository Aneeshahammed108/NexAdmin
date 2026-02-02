import { payrollList } from "@/Data/payrollData";

const statusStyle = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

export default function PayrollTable() {
  return (
    <div className="bg-white border rounded-xl overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3 text-left">Employee</th>
            <th>Month</th>
            <th>Gross</th>
            <th>Deductions</th>
            <th>Net Pay</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {payrollList.map((pay) => (
            <tr key={pay.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">
                {pay.employee}
              </td>
              <td>{pay.month}</td>
              <td>₹{pay.gross}</td>
              <td>₹{pay.deductions}</td>
              <td className="font-semibold">
                ₹{pay.net}
              </td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle[pay.status]}`}
                >
                  {pay.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
