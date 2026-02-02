"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function EmployeeAttendancePieChart({ summary }) {
  const data = {
    labels: ["Present", "Absent", "Late"],
    datasets: [
      {
        data: [
          summary.present,
          summary.absent,
          summary.late,
        ],
        backgroundColor: ["#16a34a", "#dc2626", "#ca8a04"],
      },
    ],
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <h3 className="font-semibold mb-4">
        Attendance Distribution
      </h3>
      <Doughnut data={data} />
    </div>
  );
}
