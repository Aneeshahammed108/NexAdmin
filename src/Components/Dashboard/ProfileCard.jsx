export default function ProfileCard() {
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 text-white p-5 flex items-center gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-lg font-semibold">
            S
          </div>
          <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
        </div>

        {/* Name & Role */}
        <div>
          <h3 className="font-semibold text-lg leading-tight">
            Stephan Peralt
          </h3>
          <p className="text-sm text-slate-300">
            Senior Product Designer · UI/UX Design
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4 text-sm">
        <div>
          <p className="text-gray-500">Phone Number</p>
          <p className="font-medium text-gray-900">
            +1 324 3453 545
          </p>
        </div>

        <div>
          <p className="text-gray-500">Email Address</p>
          <p className="font-medium text-gray-900">
            steperde124@example.com
          </p>
        </div>

        <div>
          <p className="text-gray-500">Report Office</p>
          <p className="font-medium text-gray-900">
            Douglas Martini
          </p>
        </div>

        <div>
          <p className="text-gray-500">Joined On</p>
          <p className="font-medium text-gray-900">
            15 Jan 2024
          </p>
        </div>
      </div>
    </div>
  );
}
