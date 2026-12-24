import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { getComplaint, updateComplaint } from "../services/complaint.service";

export default function ComplaintDetails({ id, onBack, onUpdated }) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getComplaint(id).then(setItem).catch(err => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      const result = await updateComplaint(id, { status });
      setItem(result.complaint);
      onUpdated();
    } catch (err) { setError(err.message); }
  };

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading complaint...</p>;

  return (
    <section>
      <button className="back-btn" onClick={onBack}>← Back to complaints</button>
      <div className="page-heading"><div><p className="eyebrow">COMPLAINT DETAILS</p><h1>{item.category} issue</h1></div>
        <StatusBadge status={item.status} /></div>
      <div className="details-card">
        <div className="details-grid">
          <p><b>Student Name</b><span>{item.studentName}</span></p>
          <p><b>Roll Number</b><span>{item.rollNumber}</span></p>
          <p><b>Email</b><span>{item.email}</span></p>
          <p><b>Category</b><span>{item.category}</span></p>
          <p><b>Location</b><span>{item.location}</span></p>
          <p><b>Created</b><span>{new Date(item.createdAt).toLocaleString()}</span></p>
        </div>
        <div className="description"><b>Description</b><p>{item.description}</p></div>
        <label className="status-control">Update Status
          <select value={item.status} onChange={e => changeStatus(e.target.value)}>
            {["Pending", "In Progress", "Resolved"].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>
      </div>
    </section>
  );
}
