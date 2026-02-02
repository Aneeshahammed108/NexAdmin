import KPIDrilldownLayout from "@/Components/Dashboard/KPIDrilldownLayout";

export default function AttendanceKPIPage() {
  return (
    <KPIDrilldownLayout title="Attendance Breakdown">
      <ul className="space-y-2">
        <li>Present Today: <strong>21</strong></li>
        <li>Absent: <strong>3</strong></li>
        <li>Late: <strong>2</strong></li>
      </ul>
    </KPIDrilldownLayout>
  );
}
