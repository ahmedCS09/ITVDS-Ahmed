// src/components/ViolationPieChart.jsx
import React from 'react';
import { PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';
import { violationData, COLORS } from '../data/violationData.js';

// Custom label function to display percentage on the slice
const renderCustomizedLabel = ({ name, percent }) => {
  if (percent > 0.05) { // Only show label if slice is large enough (>5%)
    return `${name} (${(percent * 100).toFixed(0)}%)`;
  }
  return '';
};

const PieChart1 = () => {

  return (
    <PieChart width={500} height={300}>
      <Pie
        dataKey="value"
        isAnimationActive={true}
        data={violationData}
        cx="50%"
        cy="50%"
        outerRadius={80}
        fill="#8884d8"
        labelLine={false} // Don't draw the line connecting label to slice
        label={renderCustomizedLabel} // Use the custom label function
      >
        {violationData.map((entry, index) => (
          // Assign colors to the slices
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip formatter={(value) => `${value}%`} />
      <Legend layout="horizontal" verticalAlign="bottom" align="center" />
    </PieChart>
  );
};

export default PieChart1