"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { payrollAnalytics } from "@/Data/payrollAnalytics";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip
);

export default function DepartmentPayrollChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Department-wise Payroll
      </h3>

      <Bar
        data={{
          labels: payrollAnalytics.departmentWise.labels,
          datasets: [
            {
              data: payrollAnalytics.departmentWise.data,
              backgroundColor: "#22c55e",
            },
          ],
        }}
        options={{
          plugins: { legend: { display: false } },
        }}
      />
    </div>
  );
}
