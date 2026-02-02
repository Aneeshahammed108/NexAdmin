export default function KPIDrilldownLayout({ title, children }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-gray-500">
          Detailed analytics and breakdown
        </p>
      </div>

      <div className="bg-white rounded-xl border p-6">
        {children}
      </div>
    </div>
  );
}
