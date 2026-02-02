import KPIDrilldownLayout from "@/Components/Dashboard/KPIDrilldownLayout";

export default function PayrollKPIPage() {
  return (
    <KPIDrilldownLayout title="Payroll Summary">
      <ul className="space-y-2">
        <li>This Month: <strong>₹110,000</strong></li>
        <li>Last Month: <strong>₹105,000</strong></li>
        <li>Growth: <strong>+4.7%</strong></li>
      </ul>
    </KPIDrilldownLayout>
  );
}
