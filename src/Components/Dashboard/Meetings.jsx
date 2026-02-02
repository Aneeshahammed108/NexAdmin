function MeetingItem({ title, time, members, status }) {
  const statusColor = {
    upcoming: "bg-blue-100 text-blue-700",
    ongoing: "bg-emerald-100 text-emerald-700",
    completed: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="flex items-start justify-between py-3">
      {/* Left */}
      <div>
        <p className="text-sm font-medium text-gray-900">
          {title}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {time} · {members} Members
        </p>
      </div>

      {/* Status */}
      <span
        className={`text-xs px-2 py-1 rounded-full ${statusColor[status]}`}
      >
        {status}
      </span>
    </div>
  );
}

export default function Meetings() {
  return (
    <div className="bg-white border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Meetings
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Meetings List */}
      <div className="divide-y">
        <MeetingItem
          title="Sprint Planning"
          time="10:00 AM – 11:00 AM"
          members={6}
          status="completed"
        />

        <MeetingItem
          title="HR Policy Discussion"
          time="01:00 PM – 02:00 PM"
          members={4}
          status="ongoing"
        />

        <MeetingItem
          title="Project Review"
          time="03:30 PM – 04:30 PM"
          members={5}
          status="upcoming"
        />
      </div>
    </div>
  );
}
