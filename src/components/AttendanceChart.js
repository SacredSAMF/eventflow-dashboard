import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AttendanceChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <XAxis dataKey="name" angle={-15} textAnchor="end" height={50} interval={0} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="attendance" fill="#2c3e50" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;