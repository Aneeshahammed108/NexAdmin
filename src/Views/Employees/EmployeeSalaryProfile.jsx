"use client";

import RequireRole from "@/Components/Auth/RequireRole";
import PageHeader from "@/Components/Layout/PageHeader";
import SalarySummaryCard from "@/Components/Employees/SalarySummaryCard";
import SalaryBreakdownChart from "@/Components/Employees/SalaryBreakdownChart";
import SalaryHistoryTable from "@/Components/Employees/SalaryHistoryTable";
import { employeeSalary } from "@/Data/employeeSalary";

export default function EmployeeSalaryProfile() {
    return (
        <RequireRole roles={["Admin", "HR"]}>
            <div className="space-y-6">
                <PageHeader
                    title={`${employeeSalary.name} – Salary`}
                    subtitle={`${employeeSalary.designation} · ${employeeSalary.department}`}
                />

                <SalarySummaryCard
                    salary={employeeSalary.currentSalary}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SalaryBreakdownChart
                        salary={employeeSalary.currentSalary}
                    />
                    <SalaryHistoryTable
                        history={employeeSalary.history}
                    />
                </div>
            </div>
        </RequireRole>
    );
}
