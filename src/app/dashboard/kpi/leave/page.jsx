import KPIDrilldownLayout from "@/Components/Dashboard/KPIDrilldownLayout";

export default function EmployeesKPIPage() {
  return (
    <KPIDrilldownLayout title="Employees Overview">
      <div className="space-y-4">
        <p>Total Employees: <strong>26</strong></p>
        <p>Active: <strong>25</strong></p>
        <p>New This Month: <strong>2</strong></p>

        <div className="mt-6">
          <p className="text-sm text-gray-500">
            (Employee list / department breakdown can go here)
          </p>
        </div>
      </div>
    </KPIDrilldownLayout>
  );
}
