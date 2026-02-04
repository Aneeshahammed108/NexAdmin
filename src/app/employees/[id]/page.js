import EmployeeProfile from "@/Views/Employees/EmployeeProfile";

export default function EmployeeProfilePage({ params }) {
  return <EmployeeProfile employeeId={params?.id} />;
}
