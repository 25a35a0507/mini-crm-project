import { useState } from 'react';

const SOURCES = ['Website', 'Referral', 'Social Media', 'Email Campaign', 'Cold Call', 'Other'];

const INIT = {
  clientName: '', email: '', phone: '', company: '',
  source: 'Website', status: 'New', notes: '',
};

export default function LeadForm({ initial = INIT, onSubmit, loading, submitLabel = 'Save Lead' }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.clientName.trim()) e.clientName = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.company.trim()) e.company = 'Company is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label>Client Name *</label>
          <input name="clientName" value={form.clientName} onChange={set} placeholder="Jane Doe" />
          {errors.clientName && <p className="field-error">{errors.clientName}</p>}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input name="email" type="email" value={form.email} onChange={set} placeholder="jane@company.com" />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Phone *</label>
          <input name="phone" value={form.phone} onChange={set} placeholder="+91 98765 43210" />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Company *</label>
          <input name="company" value={form.company} onChange={set} placeholder="Acme Corp" />
          {errors.company && <p className="field-error">{errors.company}</p>}
        </div>

        <div className="form-group">
          <label>Lead Source</label>
          <select name="source" value={form.source} onChange={set}>
            {SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select name="status" value={form.status} onChange={set}>
            <option>New</option>
            <option>Contacted</option>
            <option>Converted</option>
          </select>
        </div>

        <div className="form-group full">
          <label>Notes</label>
          <textarea name="notes" value={form.notes} onChange={set} placeholder="Any additional notes about this lead…" rows={3} />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
