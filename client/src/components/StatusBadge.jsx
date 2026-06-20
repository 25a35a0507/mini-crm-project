export default function StatusBadge({ status }) {
  const cls = {
    New: 'badge-new',
    Contacted: 'badge-contacted',
    Converted: 'badge-converted',
  }[status] || 'badge-new';

  return <span className={`badge ${cls}`}>{status}</span>;
}
