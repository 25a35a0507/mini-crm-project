import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useToast } from '../context/ToastContext';

export default function LeadDetail() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    api.get(`/leads/${id}`).then(({ data }) => setLead(data)).catch(() => {
      showToast('Lead not found', 'error');
      navigate('/leads');
    });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete lead "${lead.clientName}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/leads/${id}`);
      showToast('Lead deleted');
      navigate('/leads');
    } catch {
      showToast('Failed to delete lead', 'error');
    }
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  if (!lead) return <div className="loading-wrap"><div className="spinner" /></div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">{lead.clientName}</h1>
          <p className="page-subtitle">{lead.company} · {lead.source}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/leads" className="btn btn-ghost">← All Leads</Link>
          <Link to={`/leads/${id}/edit`} className="btn btn-primary">✏️ Edit Lead</Link>
          <button className="btn btn-danger" onClick={handleDelete}>🗑️ Delete</button>
        </div>
      </div>

      <div className="detail-card">
        <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <StatusBadge status={lead.status} />
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>
            Created {fmt(lead.createdAt)}
          </span>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <label>Client Name</label>
            <p>{lead.clientName}</p>
          </div>
          <div className="detail-item">
            <label>Email</label>
            <p><a href={`mailto:${lead.email}`} style={{ color: 'var(--indigo-light)' }}>{lead.email}</a></p>
          </div>
          <div className="detail-item">
            <label>Phone</label>
            <p><a href={`tel:${lead.phone}`} style={{ color: 'var(--indigo-light)' }}>{lead.phone}</a></p>
          </div>
          <div className="detail-item">
            <label>Company</label>
            <p>{lead.company}</p>
          </div>
          <div className="detail-item">
            <label>Lead Source</label>
            <p>{lead.source}</p>
          </div>
          <div className="detail-item">
            <label>Status</label>
            <p><StatusBadge status={lead.status} /></p>
          </div>
          {lead.notes && (
            <div className="detail-item full">
              <label>Notes</label>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>{lead.notes}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
