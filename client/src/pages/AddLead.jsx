import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import LeadForm from '../components/LeadForm';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function AddLead() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      await api.post('/leads', form);
      showToast('Lead created successfully! 🎉');
      navigate('/leads');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create lead', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Lead</h1>
          <p className="page-subtitle">Capture a new client lead</p>
        </div>
        <Link to="/leads" className="btn btn-ghost">← Back to Leads</Link>
      </div>

      <div className="form-card">
        <LeadForm onSubmit={handleSubmit} loading={loading} submitLabel="Create Lead" />
      </div>
    </>
  );
}
