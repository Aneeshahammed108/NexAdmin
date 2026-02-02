export default function PayrollTab() {
  return (
    <div className="bg-white border rounded-lg p-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2">Month</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          <tr>
            <td className="py-2">January 2026</td>
            <td>₹45,000</td>
            <td className="text-green-600">Paid</td>
          </tr>
          <tr>
            <td className="py-2">December 2025</td>
            <td>₹45,000</td>
            <td className="text-green-600">Paid</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
