"use client";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

export default function AttendanceLineChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Present",
        data: data.present,
        borderColor: "#16a34a",
        backgroundColor: "#16a34a",
        tension: 0.3,
      },
      {
        label: "Absent",
        data: data.absent,
        borderColor: "#dc2626",
        backgroundColor: "#dc2626",
        tension: 0.3,
      },
      {
        label: "Late",
        data: data.late,
        borderColor: "#ca8a04",
        backgroundColor: "#ca8a04",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-4">
        Weekly Attendance Trend
      </h3>
      <Line data={chartData} />
    </div>
  );
}
