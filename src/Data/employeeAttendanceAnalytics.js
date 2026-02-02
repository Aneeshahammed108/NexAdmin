export const employeeAttendanceAnalytics = {
  employees: [
    {
      id: 1,
      name: "John Doe",
      summary: { present: 18, absent: 2, late: 3 },
      trend: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        present: [4, 5, 4, 5],
        absent: [1, 0, 1, 0],
        late: [0, 1, 1, 1],
      },
    },
    {
      id: 2,
      name: "Priya Sharma",
      summary: { present: 20, absent: 1, late: 2 },
      trend: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        present: [5, 5, 5, 5],
        absent: [0, 1, 0, 0],
        late: [0, 0, 1, 1],
      },
    },
    {
      id: 3,
      name: "Alex Martin",
      summary: { present: 17, absent: 4, late: 3 },
      trend: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        present: [4, 4, 5, 4],
        absent: [1, 1, 1, 1],
        late: [0, 1, 1, 1],
      },
    },
  ],
};
