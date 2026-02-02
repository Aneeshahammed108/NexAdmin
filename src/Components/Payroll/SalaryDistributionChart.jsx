"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { payrollAnalytics } from "@/Data/payrollAnalytics";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SalaryDistributionChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Salary Distribution
      </h3>

      {/* Chart Wrapper (controls size) */}
      <div className="flex justify-center">
        <div className="w-[260px] h-[260px]">
          <Doughnut
            data={{
              labels:
                payrollAnalytics.salaryDistribution.labels,
              datasets: [
                {
                  data:
                    payrollAnalytics.salaryDistribution
                      .data,
                  backgroundColor: [
                    "#60a5fa",
                    "#34d399",
                    "#facc15",
                    "#ef4444",
                  ],
                  borderWidth: 0,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false, // 🔑 key fix
              plugins: {
                legend: {
                  position: "bottom",
                  labels: {
                    boxWidth: 10,
                    padding: 12,
                  },
                },
              },
              cutout: "65%", // makes it more professional
            }}
          />
        </div>
      </div>
    </div>
  );
}
