"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { leaveAnalytics } from "@/Data/leaveAnalytics";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function LeaveTypeChart() {
  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="text-sm font-medium mb-4">
        Leave Count by Type
      </h3>

      <Bar
        data={{
          labels: leaveAnalytics.byType.labels,
          datasets: [
            {
              label: "Leaves",
              data: leaveAnalytics.byType.data,
              backgroundColor: "#3b82f6",
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
        }}
      />
    </div>
  );
}
