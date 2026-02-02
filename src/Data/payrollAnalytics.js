export const payrollAnalytics = {
  summary: {
    totalPayroll: 480000,
    averageSalary: 18500,
    highestSalary: 42000,
    lowestSalary: 12000,
  },

  monthlyTrend: {
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb"],
    data: [420000, 440000, 455000, 470000, 480000],
  },

  departmentWise: {
    labels: ["HR", "Engineering", "Design", "Sales"],
    data: [85000, 260000, 90000, 45000],
  },

  salaryDistribution: {
    labels: ["<15k", "15k–25k", "25k–40k", ">40k"],
    data: [6, 12, 6, 2],
  },
};
