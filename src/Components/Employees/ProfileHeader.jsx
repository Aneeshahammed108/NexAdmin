export default function ProfileHeader() {
  return (
    <div className="bg-white rounded-lg border p-6 flex flex-col sm:flex-row sm:items-center gap-6">
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
        S
      </div>

      {/* Info */}
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-gray-900">
          Stephan Peralt
        </h2>
        <p className="text-sm text-gray-500">
          Senior Product Designer · UI/UX Design
        </p>

        <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
          <span>📧 steperde124@example.com</span>
          <span>📞 +1 324 3453 545</span>
        </div>
      </div>

      {/* Status */}
      <span className="px-4 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
        Active
      </span>
    </div>
  );
}
