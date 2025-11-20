import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function WeeklyChart({ dataPoints }) {
  const data = {
    labels: dataPoints?.labels || ['Nov','Dec','Jan','Feb','Mar'],
    datasets: [{
      label: 'kg CO₂',
      data: dataPoints?.values || [3,6,4,8,5],
      // default colors left to Chart.js
    }]
  };
  const options = { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };
  return (
    <div className="card p-3 bg-dark text-black mb-3">
      <h6 className="mb-3">Weekly Summary</h6>
      <Bar data={data} options={options} />
    </div>
  );
}
