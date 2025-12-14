// src/components/ViolationBarChart.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import { violationData, COLORS } from '../data/violationData';

const BarChart1 = () => {
  return (
    <BarChart
      width={500}
      height={300}
      data={violationData}
      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
      <XAxis 
        dataKey="name" 
        angle={-15} 
        textAnchor="end" 
        height={50} 
        stroke="#fff" 
      />
      <YAxis 
        label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', fill: "#fff" }}
        stroke="#fff"
      />
      <Tooltip />
      <Legend />
      <Bar dataKey="value" name="Violation Percentage">
        {violationData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Bar>
    </BarChart>
  );
};

export default BarChart1;
