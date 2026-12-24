import StatusBadge from "./StatusBadge";

export default function ComplaintList({ complaints, onView, onDelete }) {
  if (!complaints.length) return <div className="empty">No complaints found.</div>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Student</th><th>Roll Number</th><th>Category</th><th>Location</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {complaints.map(item => (
            <tr key={item._id}>
              <td>{item.studentName}</td>
              <td>{item.rollNumber}</td>
              <td>{item.category}</td>
              <td>{item.location}</td>
              <td><StatusBadge status={item.status} /></td>
              <td className="actions">
                <button className="small-btn" onClick={() => onView(item._id)}>Details</button>
                <button className="small-btn danger" onClick={() => onDelete(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
