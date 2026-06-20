import { useEffect, useState } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Title, Tooltip, Legend, Filler
);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports').then(({ data }) => {
      setStats(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;

  const statusData = {
    labels: ['New', 'Contacted', 'Converted'],
    datasets: [{
      data: [stats?.newLeads || 0, stats?.contacted || 0, stats?.converted || 0],
      backgroundColor: ['#4F6EF7', '#F5A623', '#22C9A0'],
      borderWidth: 0,
      hoverOffset: 6,
    }],
  };

  const monthlyLabels = (stats?.monthly || []).map(
    (m) => `${MONTHS[m._id.month - 1]} ${m._id.year}`
  );
  const monthlyData = {
    labels: monthlyLabels.length ? monthlyLabels : ['No data'],
    datasets: [{
      label: 'Leads',
      data: (stats?.monthly || []).map((m) => m.count),
      backgroundColor: 'rgba(79,110,247,0.25)',
      borderColor: '#4F6EF7',
      borderWidth: 2,
      borderRadius: 6,
    }],
  };

  const chartOpts = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#1E2A45', titleColor: '#E8EDF8', bodyColor: '#8A97B8' },
    },
    scales: {
      x: { ticks: { color: '#8A97B8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#8A97B8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true },
    },
  };

  const doughnutOpts = {
    responsive: true,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#8A97B8', font: { size: 12 }, padding: 16, boxWidth: 12 },
      },
      tooltip: { backgroundColor: '#1E2A45', titleColor: '#E8EDF8', bodyColor: '#8A97B8' },
    },
  };

  const cards = [
    { label: 'Total Leads', value: stats?.total ?? 0, icon: '👥', color: 'indigo' },
    { label: 'New Leads', value: stats?.newLeads ?? 0, icon: '🆕', color: 'indigo' },
    { label: 'Contacted', value: stats?.contacted ?? 0, icon: '📞', color: 'amber' },
    { label: 'Converted', value: stats?.converted ?? 0, icon: '✅', color: 'mint' },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your lead pipeline</p>
        </div>
      </div>

      <div className="stat-grid">
        {cards.map((c) => (
          <div key={c.label} className={`stat-card ${c.color}`}>
            <div className="stat-header">
              <span className="stat-label">{c.label}</span>
              <div className={`stat-icon ${c.color}`}>{c.icon}</div>
            </div>
            <div className="stat-value">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <div className="chart-title">📊 Monthly Lead Growth</div>
          <Bar data={monthlyData} options={chartOpts} />
        </div>
        <div className="chart-card">
          <div className="chart-title">🥧 Leads by Status</div>
          <Doughnut data={statusData} options={doughnutOpts} />
        </div>
      </div>
    </>
  );
}
