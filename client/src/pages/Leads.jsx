import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useToast } from '../context/ToastContext';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (status !== 'All') params.status = status;
      const { data } = await api.get('/leads', { params });
      setLeads(data.leads);
      setTotal(data.total);
      setPages(data.pages);
    } catch {
      showToast('Failed to load leads', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [search, status]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete lead "${name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/leads/${id}`);
      showToast('Lead deleted successfully');
      fetchLeads();
    } catch {
      showToast('Failed to delete lead', 'error');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">{total} total lead{total !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/leads/add" className="btn btn-primary">➕ Add Lead</Link>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, email, company…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="filter-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : leads.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No leads found</h3>
            <p>Try adjusting your search or add a new lead</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Client</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, i) => (
                  <tr key={lead._id}>
                    <td className="mono">{(page - 1) * 10 + i + 1}</td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{lead.clientName}</td>
                    <td>{lead.email}</td>
                    <td className="mono">{lead.phone}</td>
                    <td>{lead.company}</td>
                    <td>{lead.source}</td>
                    <td><StatusBadge status={lead.status} /></td>
                    <td className="mono">{formatDate(lead.createdAt)}</td>
                    <td>
                      <div className="actions-cell">
                        <button
                          className="btn btn-ghost btn-sm btn-icon"
                          title="View"
                          onClick={() => navigate(`/leads/${lead._id}`)}
                        >👁️</button>
                        <button
                          className="btn btn-ghost btn-sm btn-icon"
                          title="Edit"
                          onClick={() => navigate(`/leads/${lead._id}/edit`)}
                        >✏️</button>
                        <button
                          className="btn btn-danger btn-sm btn-icon"
                          title="Delete"
                          onClick={() => handleDelete(lead._id, lead.clientName)}
                        >🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pages > 1 && (
          <div className="pagination">
            <span className="pagination-info">
              Page {page} of {pages} · {total} leads
            </span>
            <div className="pagination-btns">
              <button
                className="btn btn-ghost btn-sm"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >← Prev</button>
              <button
                className="btn btn-ghost btn-sm"
                disabled={page === pages}
                onClick={() => setPage(page + 1)}
              >Next →</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
