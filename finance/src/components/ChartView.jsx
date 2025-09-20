import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

function ChartView({ transactions }) {
  // Total Income & Expense
  const incomeTotal = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenseTotal = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const incomeExpenseData = [
    { name: "Income", value: incomeTotal },
    { name: "Expense", value: expenseTotal },
  ];

  // Expense breakdown by category
  const expenseData = [
    { name: "Food", value: 0 },
    { name: "Bills", value: 0 },
    { name: "Travel", value: 0 },
    { name: "Other", value: 0 },
  ];

  transactions
    .filter((t) => t.type === "Expense")
    .forEach((t) => {
      const index = expenseData.findIndex((d) => d.name === t.category);
      if (index !== -1) expenseData[index].value += t.amount;
    });

  // Monthly summary
  const monthlyData = {};
  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    if (!monthlyData[month]) monthlyData[month] = { month, Income: 0, Expense: 0, Balance: 0 };
    monthlyData[month][t.type] += t.amount;
  });

  // Calculate balance over time
  let runningBalance = 0;
  const monthlySummary = Object.values(monthlyData).map((m) => {
    runningBalance += m.Income - m.Expense;
    return { ...m, Balance: runningBalance };
  });

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="chart-container">
      <h2>Income vs Expenses</h2>
      <BarChart width={500} height={250} data={incomeExpenseData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#0088FE" />
      </BarChart>

      <h2>Expense Breakdown</h2>
      <PieChart width={400} height={300}>
        <Pie
          data={expenseData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {expenseData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      <h2>Monthly Summary</h2>
      <BarChart width={500} height={250} data={monthlySummary}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="Income" fill="#00C49F" />
        <Bar dataKey="Expense" fill="#FF8042" />
      </BarChart>

      <h2>Balance Over Time</h2>
      <LineChart width={500} height={250} data={monthlySummary}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="Balance" stroke="#FFBB28" strokeWidth={3} />
      </LineChart>
    </div>
  );
}

export default ChartView;
