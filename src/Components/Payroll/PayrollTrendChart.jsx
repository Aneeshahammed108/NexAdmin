"use client";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { payrollAnalytics } from "@/Data/payrollAnalytics";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
);

export default function PayrollTrendChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Payroll Trend (Monthly)
      </h3>

      <Line
        data={{
          labels: payrollAnalytics.monthlyTrend.labels,
          datasets: [
            {
              data: payrollAnalytics.monthlyTrend.data,
              borderColor: "#3b82f6",
              backgroundColor: "#3b82f6",
              tension: 0.4,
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
