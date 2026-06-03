import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "../styles/ProgressChart.css";

const data = [
  {
    day: "Mon",
    weight: 72
  },
  {
    day: "Tue",
    weight: 71
  },
  {
    day: "Wed",
    weight: 70
  },
  {
    day: "Thu",
    weight: 70
  },
  {
    day: "Fri",
    weight: 69
  },
  {
    day: "Sat",
    weight: 68
  },
  {
    day: "Sun",
    weight: 67
  }
];

function ProgressChart() {

  return (

    <div className="chart-section">

      <h2>📈 Weekly Progress</h2>

      <ResponsiveContainer width="100%" height={350}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="weight"
            stroke="#ff9800"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default ProgressChart;