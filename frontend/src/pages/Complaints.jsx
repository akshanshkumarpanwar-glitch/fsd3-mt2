import { useEffect, useState } from "react";
import ComplaintList from "../components/ComplaintList";
import { getComplaints } from "../services/complaint.service";

export default function Complaints({ refreshKey, onView, onDelete }) {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ rollNumber: "", category: "", status: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    getComplaints(filters).then(data => { setComplaints(data); setError(""); })
      .catch(err => setError(err.message));
  }, [filters, refreshKey]);

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">RECORDS</p><h1>All Complaints</h1>
        <p className="muted">Search, filter and manage submitted complaints.</p></div></div>
      <div className="filters">
        <input name="rollNumber" placeholder="Search by roll number" value={filters.rollNumber} onChange={change} />
        <select name="category" value={filters.category} onChange={change}>
          <option value="">All Categories</option>
          {["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"].map(x => <option key={x}>{x}</option>)}
        </select>
        <select name="status" value={filters.status} onChange={change}>
          <option value="">All Statuses</option>
          {["Pending", "In Progress", "Resolved"].map(x => <option key={x}>{x}</option>)}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <ComplaintList complaints={complaints} onView={onView} onDelete={onDelete} />
    </section>
  );
}
