"use client";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale
);

export default function MiniLineChart({ data }) {
  return (
    <Line
      data={{
        labels: data.map((_, i) => i + 1),
        datasets: [
          {
            data,
            borderColor: "#2563eb",
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 0,
          },
        ],
      }}
      options={{
        plugins: { legend: { display: false } },
        scales: {
          x: { display: false },
          y: { display: false },
        },
      }}
      height={40}
    />
  );
}
