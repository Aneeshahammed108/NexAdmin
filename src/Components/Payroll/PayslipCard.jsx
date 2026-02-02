export default function PayslipCard({ data }) {
  return (
    <div className="bg-white border rounded-xl p-6 space-y-3">
      <h3 className="font-semibold text-lg">
        {data.employee}
      </h3>

      <p className="text-sm text-gray-500">
        {data.month}
      </p>

      <div className="text-sm space-y-1">
        <p>Gross Salary: ₹{data.gross}</p>
        <p>Deductions: ₹{data.deductions}</p>
        <p className="font-semibold">
          Net Pay: ₹{data.net}
        </p>
      </div>

      <button className="text-blue-600 text-sm hover:underline">
        Download Payslip
      </button>
    </div>
  );
}
