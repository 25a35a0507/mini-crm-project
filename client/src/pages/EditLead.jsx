import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import LeadForm from '../components/LeadForm';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function EditLead() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    api.get(`/leads/${id}`).then(({ data }) => setLead(data)).catch(() => {
      showToast('Lead not found', 'error');
      navigate('/leads');
    });
  }, [id]);

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      await api.put(`/leads/${id}`, form);
      showToast('Lead updated successfully!');
      navigate(`/leads/${id}`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update lead', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!lead) return <div className="loading-wrap"><div className="spinner" /></div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Lead</h1>
          <p className="page-subtitle">{lead.clientName}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to={`/leads/${id}`} className="btn btn-ghost">← Back to Detail</Link>
          <Link to="/leads" className="btn btn-ghost">All Leads</Link>
        </div>
      </div>

      <div className="form-card">
        <LeadForm
          initial={{
            clientName: lead.clientName,
            email: lead.email,
            phone: lead.phone,
            company: lead.company,
            source: lead.source,
            status: lead.status,
            notes: lead.notes || '',
          }}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Update Lead"
        />
      </div>
    </>
  );
}
