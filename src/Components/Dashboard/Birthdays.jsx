function BirthdayItem({ name, role, date }) {
  return (
    <div className="flex items-center justify-between py-3">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-semibold">
          🎂
        </div>

        <div>
          <p className="text-sm font-medium text-gray-900">
            {name}
          </p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>

      {/* Date */}
      <span className="text-xs text-gray-500">{date}</span>
    </div>
  );
}

export default function Birthdays() {
  return (
    <div className="bg-white border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Birthdays
        </h3>
        <button className="text-sm text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Birthday List */}
      <div className="divide-y">
        <BirthdayItem
          name="Melissa Joan"
          role="HR Manager"
          date="Today"
        />
        <BirthdayItem
          name="John Doe"
          role="Frontend Developer"
          date="Tomorrow"
        />
        <BirthdayItem
          name="Douglas Martini"
          role="Team Lead"
          date="25 Mar"
        />
      </div>
    </div>
  );
}
