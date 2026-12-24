import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard().then(setStats).catch(err => setError(err.message));
  }, []);

  const cards = [
    ["Total Complaints", stats.total, "total"],
    ["Pending", stats.pending, "pending"],
    ["In Progress", stats.inProgress, "progress"],
    ["Resolved", stats.resolved, "resolved"]
  ];

  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1>
        <p className="muted">Monitor campus facility complaints.</p></div></div>
      {error && <p className="error">{error}</p>}
      <div className="stats-grid">
        {cards.map(([label, value, type]) => <div className={`stat-card ${type}`} key={label}>
          <p>{label}</p><strong>{value}</strong>
        </div>)}
      </div>
    </section>
  );
}
