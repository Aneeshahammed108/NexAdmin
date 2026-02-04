"use client";

export default function KPIComparison({ range, onChange }) {
  const ranges = ["Today", "Week", "Month"];

  return (
    <div className="flex gap-2">
      {ranges.map((r) => (
        <button
          key={r}
          onClick={() => onChange(r)}
          className={`px-3 py-1.5 rounded-xl text-sm transition ${
            range === r
              ? "bg-blue-600 text-white shadow"
              : "bg-white/70 hover:bg-gray-100"
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
