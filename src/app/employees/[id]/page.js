import EmployeeProfile from "@/Pages/Employees/EmployeeProfile";

export default function EmployeeProfilePage({ params }) {
  return <EmployeeProfile employeeId={params?.id} />;
}
