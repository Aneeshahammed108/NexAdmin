export const dashboardAnalytics = {
  All: {
    employees: { total: 128, active: 120, newThisMonth: 6 },
    attendance: {
      todayPresent: 96,
      todayAbsent: 12,
      todayLate: 8,
      weeklyTrend: [90, 92, 95, 96, 94],
    },
    leave: { pending: 5, approved: 18 },
    payroll: { thisMonth: 480000, lastMonth: 455000 },
  },

  HR: {
    employees: { total: 18, active: 17, newThisMonth: 1 },
    attendance: {
      todayPresent: 14,
      todayAbsent: 2,
      todayLate: 2,
      weeklyTrend: [13, 14, 14, 15, 14],
    },
    leave: { pending: 1, approved: 4 },
    payroll: { thisMonth: 85000, lastMonth: 83000 },
  },

  Design: {
    employees: { total: 26, active: 25, newThisMonth: 2 },
    attendance: {
      todayPresent: 21,
      todayAbsent: 3,
      todayLate: 2,
      weeklyTrend: [20, 22, 23, 21, 22],
    },
    leave: { pending: 2, approved: 6 },
    payroll: { thisMonth: 110000, lastMonth: 105000 },
  },

  Engineering: {
    employees: { total: 84, active: 78, newThisMonth: 3 },
    attendance: {
      todayPresent: 61,
      todayAbsent: 4,
      todayLate: 4,
      weeklyTrend: [57, 56, 58, 59, 61],
    },
    leave: { pending: 2, approved: 8 },
    payroll: { thisMonth: 285000, lastMonth: 267000 },
  },
};
