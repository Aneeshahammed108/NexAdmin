"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { leaveAnalytics } from "@/Data/leaveAnalytics";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function LeaveStatusChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Leave Status Distribution
      </h3>

      <Doughnut
        data={{
          labels: leaveAnalytics.byStatus.labels,
          datasets: [
            {
              data: leaveAnalytics.byStatus.data,
              backgroundColor: [
                "#22c55e",
                "#facc15",
                "#ef4444",
              ],
            },
          ],
        }}
        options={{
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        }}
      />
    </div>
  );
}
