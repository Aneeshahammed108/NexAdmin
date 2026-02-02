function NotificationItem({ message, time, type }) {
  const colors = {
    info: "bg-blue-500",
    success: "bg-emerald-500",
    warning: "bg-orange-500",
  };

  return (
    <div className="flex items-start gap-3 py-3">
      {/* Icon */}
      <div
        className={`h-8 w-8 rounded-full flex items-center justify-center text-white text-sm ${colors[type]}`}
      >
        🔔
      </div>

      {/* Content */}
      <div className="flex-1">
        <p className="text-sm text-gray-800">{message}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
}

export default function Notifications() {
  return (
    <div className="bg-white border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Notifications
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* List */}
      <div className="divide-y">
        <NotificationItem
          type="info"
          message="New employee John Doe joined the team"
          time="Just now"
        />

        <NotificationItem
          type="success"
          message="Leave request approved for Melissa"
          time="10 minutes ago"
        />

        <NotificationItem
          type="warning"
          message="Payroll processing pending for March"
          time="1 hour ago"
        />

        <NotificationItem
          type="info"
          message="Team meeting scheduled at 3:00 PM"
          time="Today"
        />
      </div>
    </div>
  );
}
