function TeamMember({ name, role, online }) {
  return (
    <div className="flex items-center justify-between py-3">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="h-9 w-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold">
            {name.charAt(0)}
          </div>
          {online && (
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 border-2 border-white rounded-full"></span>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-gray-900">
            {name}
          </p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>

      {/* Action */}
      <button className="text-xs text-blue-600 hover:underline">
        View
      </button>
    </div>
  );
}

export default function TeamMembers() {
  return (
    <div className="bg-white border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Team Members
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Members */}
      <div className="divide-y">
        <TeamMember
          name="Stephan Peralt"
          role="Product Designer"
          online
        />
        <TeamMember
          name="Melissa Joan"
          role="HR Manager"
          online
        />
        <TeamMember
          name="Douglas Martini"
          role="Team Lead"
        />
        <TeamMember
          name="John Doe"
          role="Frontend Developer"
          online
        />
      </div>
    </div>
  );
}
