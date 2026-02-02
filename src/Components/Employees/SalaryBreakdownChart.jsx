"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SalaryBreakdownChart({ salary }) {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Salary Breakdown
      </h3>

      <div className="flex justify-center">
        <div className="w-[260px] h-[260px]">
          <Doughnut
            data={{
              labels: [
                "Basic",
                "HRA",
                "Allowances",
                "Deductions",
              ],
              datasets: [
                {
                  data: [
                    salary.basic,
                    salary.hra,
                    salary.allowances,
                    salary.deductions,
                  ],
                  backgroundColor: [
                    "#3b82f6",
                    "#22c55e",
                    "#facc15",
                    "#ef4444",
                  ],
                  borderWidth: 0,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { boxWidth: 10 },
                },
              },
              cutout: "65%",
            }}
          />
        </div>
      </div>
    </div>
  );
}
