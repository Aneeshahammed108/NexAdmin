function ProgressBar({ value }) {
  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-blue-600 rounded-full"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function ProjectCard({ title, status, progress, due }) {
  return (
    <div className="bg-white border rounded-xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
          {status}
        </span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="text-gray-700 font-medium">
            {progress}%
          </span>
        </div>
        <ProgressBar value={progress} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex -space-x-2">
          <div className="h-8 w-8 rounded-full bg-blue-500 border-2 border-white" />
          <div className="h-8 w-8 rounded-full bg-purple-500 border-2 border-white" />
          <div className="h-8 w-8 rounded-full bg-orange-500 border-2 border-white" />
        </div>

        <span className="text-sm text-gray-500">
          Due: {due}
        </span>
      </div>
    </div>
  );
}

export default function ProjectsGrid() {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Projects
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          title="NexAdmin Dashboard"
          status="Active"
          progress={75}
          due="15 Apr"
        />

        <ProjectCard
          title="HR Management System"
          status="Active"
          progress={45}
          due="30 Apr"
        />

        <ProjectCard
          title="Payroll Automation"
          status="Pending"
          progress={30}
          due="10 May"
        />

        <ProjectCard
          title="Employee Portal"
          status="Completed"
          progress={100}
          due="01 Mar"
        />
      </div>
    </div>
  );
}
