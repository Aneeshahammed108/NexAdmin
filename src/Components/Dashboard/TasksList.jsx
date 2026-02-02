function TaskItem({ title, priority, due, statusColor }) {
  return (
    <div className="flex items-center justify-between py-3 border-b last:border-b-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <span
          className={`h-2.5 w-2.5 rounded-full ${statusColor}`}
        ></span>

        <div>
          <p className="text-sm font-medium text-gray-900">
            {title}
          </p>
          <p className="text-xs text-gray-500">
            Priority: {priority}
          </p>
        </div>
      </div>

      {/* Right */}
      <span className="text-xs text-gray-500">
        {due}
      </span>
    </div>
  );
}

export default function TasksList() {
  return (
    <div className="bg-white border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Tasks
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Tasks */}
      <div className="divide-y">
        <TaskItem
          title="Update employee onboarding flow"
          priority="High"
          due="Today"
          statusColor="bg-red-500"
        />

        <TaskItem
          title="Prepare payroll summary"
          priority="Medium"
          due="Tomorrow"
          statusColor="bg-orange-500"
        />

        <TaskItem
          title="Review leave requests"
          priority="Low"
          due="25 Mar"
          statusColor="bg-green-500"
        />

        <TaskItem
          title="Design attendance dashboard"
          priority="Medium"
          due="30 Mar"
          statusColor="bg-blue-500"
        />
      </div>
    </div>
  );
}
