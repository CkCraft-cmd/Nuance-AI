import React from "react";
import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line, Pie } from "react-chartjs-2";
import "./Dashboard.css";

ChartJS.register(
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const Charts = ({ user }) => {
  // Use real user stats
  const statsMap = user?.categoryStats || {};
  const labels = Object.keys(statsMap).length > 0 ? Object.keys(statsMap) : ["AI", "Tech", "Business"];
  const values = Object.keys(statsMap).length > 0 ? Object.values(statsMap) : [10, 5, 3];

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Articles Read",
        data: [2, 5, 10, 8, user?.articlesRead || 15],
        borderColor: "#6366f1",
        backgroundColor: "rgba(99, 102, 241, 0.5)",
        tension: 0.4,
        fill: false
      }
    ]
  };

  const pieData = {
    labels: labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#fcd34d", "#10b981", "#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6"],
        borderWidth: 0,
      }
    ]
  };

  const chartOptions = {
    plugins: {
      legend: { labels: { color: "#94a3b8" } }
    },
    scales: {
      x: { ticks: { color: "#64748b" }, grid: { color: "rgba(255,255,255,0.05)" } },
      y: { ticks: { color: "#64748b", stepSize: 5 }, grid: { color: "rgba(255,255,255,0.05)" } }
    }
  };

  const pieOptions = {
    plugins: {
      legend: { 
        position: 'bottom',
        labels: { 
          color: "#94a3b8",
          padding: 20,
          font: { size: 11, family: "'Plus Jakarta Sans', sans-serif" }
        } 
      }
    }
  };

  return (
    <div className="chart-section">
      <div className="chart-wrapper">
        <h3>Reading Trend</h3>
        <Line data={lineData} options={chartOptions} />
      </div>

      <div className="chart-wrapper">
        <h3>Topics Distribution</h3>
        <Pie data={pieData} options={pieOptions} />
      </div>
    </div>
  );
};

export default Charts;
