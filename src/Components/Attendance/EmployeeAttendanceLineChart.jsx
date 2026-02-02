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

export default function EmployeeAttendanceLineChart({ trend }) {
  const data = {
    labels: trend.labels,
    datasets: [
      {
        label: "Present",
        data: trend.present,
        borderColor: "#16a34a",
        tension: 0.3,
      },
      {
        label: "Absent",
        data: trend.absent,
        borderColor: "#dc2626",
        tension: 0.3,
      },
      {
        label: "Late",
        data: trend.late,
        borderColor: "#ca8a04",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-4">
        Attendance Trend
      </h3>
      <Line data={data} />
    </div>
  );
}
