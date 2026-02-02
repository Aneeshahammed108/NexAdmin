"use client";

export default function ProfileTabs({ active, onChange }) {
  const tabs = ["Attendance", "Leave", "Payroll"];

  return (
    <div className="border-b flex gap-6">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`pb-3 text-sm font-medium transition
            ${
              active === tab
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
