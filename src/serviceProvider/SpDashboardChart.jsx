import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

import "../assets/css/chart.css";

// Weekly Data
const weeklyData = [
  { name: "Mon", jobs: 4 },
  { name: "Tue", jobs: 7 },
  { name: "Wed", jobs: 5 },
  { name: "Thu", jobs: 8 },
  { name: "Fri", jobs: 6 },
  { name: "Sat", jobs: 9 },
  { name: "Sun", jobs: 3 }
];

// Monthly Data
const monthlyData = [
  { name: "Jan", jobs: 40 },
  { name: "Feb", jobs: 55 },
  { name: "Mar", jobs: 48 },
  { name: "Apr", jobs: 60 },
  { name: "May", jobs: 72 },
  { name: "Jun", jobs: 65 }
];

const DashboardChart = () => {
  return (
    <div className="charts-wrapper">
      
      {/* Weekly Line Chart */}
      <div className="chart-card">
        <h3>Weekly Jobs Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="jobs"
              stroke="#f59e0b"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Bar Chart */}
      <div className="chart-card">
        <h3>Weekly Job Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="jobs" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Jobs Chart */}
      <div className="chart-card full-width">
        <h3>Monthly Jobs Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="jobs" fill="#ff7e5f" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default DashboardChart;