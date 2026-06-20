import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useToast } from '../context/ToastContext';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Reports() {
  const [data, setData] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    Promise.all([
      api.get('/reports'),
      api.get('/leads', { params: { limit: 1000 } }),
    ]).then(([r, l]) => {
      setData(r.data);
      setLeads(l.data.leads);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const exportCSV = () => {
    const headers = ['ID,Client Name,Email,Phone,Company,Source,Status,Created'];
    const rows = leads.map((l) =>
      `${l._id},${l.clientName},${l.email},${l.phone},${l.company},${l.source},${l.status},${new Date(l.createdAt).toLocaleDateString()}`
    );
    const csv = [...headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `leads-report-${Date.now()}.csv`;
    a.click(); URL.revokeObjectURL(url);
    showToast('CSV exported successfully!');
  };

  const exportPDF = () => {
    const html = `
      <!DOCTYPE html><html><head>
      <title>Leads Report</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 24px; color: #111; }
        h1 { font-size: 22px; margin-bottom: 8px; }
        p  { color: #666; font-size: 13px; margin-bottom: 20px; }
        .stats { display: flex; gap: 16px; margin-bottom: 24px; }
        .stat { background: #f5f5f5; border-radius: 8px; padding: 14px 20px; flex: 1; }
        .stat .num { font-size: 28px; font-weight: 700; }
        .stat .lbl { font-size: 12px; color: #666; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th { background: #f0f0f0; text-align: left; padding: 8px; border: 1px solid #ddd; }
        td { padding: 7px 8px; border: 1px solid #eee; }
        tr:nth-child(even) td { background: #fafafa; }
      </style></head><body>
      <h1>LeadTrack CRM — Leads Report</h1>
      <p>Generated on ${new Date().toLocaleString()}</p>
      <div class="stats">
        <div class="stat"><div class="num">${data?.total ?? 0}</div><div class="lbl">Total Leads</div></div>
        <div class="stat"><div class="num">${data?.newLeads ?? 0}</div><div class="lbl">New</div></div>
        <div class="stat"><div class="num">${data?.contacted ?? 0}</div><div class="lbl">Contacted</div></div>
        <div class="stat"><div class="num">${data?.converted ?? 0}</div><div class="lbl">Converted</div></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Company</th><th>Source</th><th>Status</th><th>Created</th></tr></thead>
        <tbody>
          ${leads.map((l, i) => `
            <tr>
              <td>${i + 1}</td><td>${l.clientName}</td><td>${l.email}</td>
              <td>${l.phone}</td><td>${l.company}</td><td>${l.source}</td>
              <td>${l.status}</td><td>${new Date(l.createdAt).toLocaleDateString()}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      </body></html>
    `;
    const win = window.open('', '_blank');
    win.document.write(html);
    win.document.close();
    win.print();
    showToast('PDF print dialog opened!');
  };

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;

  const monthlyLabels = (data?.monthly || []).map(
    (m) => `${MONTHS[m._id.month - 1]} ${m._id.year}`
  );
  const chartData = {
    labels: monthlyLabels.length ? monthlyLabels : ['No data'],
    datasets: [{
      label: 'Leads Added',
      data: (data?.monthly || []).map((m) => m.count),
      backgroundColor: 'rgba(79,110,247,0.3)',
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
      x: { ticks: { color: '#8A97B8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#8A97B8' }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true },
    },
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Analytics and lead export</p>
        </div>
        <div className="report-actions">
          <button className="btn btn-ghost" onClick={exportCSV}>⬇️ Export CSV</button>
          <button className="btn btn-primary" onClick={exportPDF}>🖨️ Export PDF</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Leads',  value: data?.total ?? 0,     color: 'indigo', icon: '👥' },
          { label: 'New',          value: data?.newLeads ?? 0,  color: 'indigo', icon: '🆕' },
          { label: 'Contacted',    value: data?.contacted ?? 0, color: 'amber',  icon: '📞' },
          { label: 'Converted',    value: data?.converted ?? 0, color: 'mint',   icon: '✅' },
        ].map((c) => (
          <div key={c.label} className={`stat-card ${c.color}`}>
            <div className="stat-header">
              <span className="stat-label">{c.label}</span>
              <div className={`stat-icon ${c.color}`}>{c.icon}</div>
            </div>
            <div className="stat-value">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="chart-card" style={{ marginBottom: 20 }}>
        <div className="chart-title">📊 Monthly Lead Growth (Last 6 Months)</div>
        <Bar data={chartData} options={chartOpts} height={80} />
      </div>

      {/* Source breakdown */}
      {data?.bySource?.length > 0 && (
        <div className="table-card" style={{ marginBottom: 20 }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 600, fontSize: 13 }}>
            📍 Leads by Source
          </div>
          <table>
            <thead><tr><th>Source</th><th>Count</th><th>Share</th></tr></thead>
            <tbody>
              {data.bySource.map((s) => (
                <tr key={s._id}>
                  <td style={{ color: 'var(--text-primary)' }}>{s._id}</td>
                  <td className="mono">{s.count}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        height: 6, borderRadius: 3, background: 'var(--indigo)',
                        width: `${Math.round((s.count / (data?.total || 1)) * 100)}%`,
                        minWidth: 4, maxWidth: 160,
                      }} />
                      <span className="mono" style={{ fontSize: 11 }}>
                        {Math.round((s.count / (data?.total || 1)) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* All leads table */}
      <div className="table-card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 600, fontSize: 13 }}>
          📋 All Leads ({leads.length})
        </div>
        {leads.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No leads yet</h3>
            <p>Add your first lead to see it here</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Client</th><th>Company</th>
                  <th>Source</th><th>Status</th><th>Created</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l, i) => (
                  <tr key={l._id}>
                    <td className="mono">{i + 1}</td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{l.clientName}</td>
                    <td>{l.company}</td>
                    <td>{l.source}</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td className="mono">{fmt(l.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
