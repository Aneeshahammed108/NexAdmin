export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border rounded-lg p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900">
            {value}
          </p>
        </div>

        {icon && (
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-lg">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
