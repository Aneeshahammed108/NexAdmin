import { salaryStructure } from "@/Data/salaryData";

export default function SalaryStructureTable() {
  return (
    <div className="bg-white border rounded-xl overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3 text-left">Grade</th>
            <th>Basic</th>
            <th>HRA</th>
            <th>Allowances</th>
            <th>CTC</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {salaryStructure.map((row) => (
            <tr key={row.grade} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">
                {row.grade}
              </td>
              <td>₹{row.basic}</td>
              <td>₹{row.hra}</td>
              <td>₹{row.allowances}</td>
              <td className="font-semibold">
                ₹{row.ctc}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
