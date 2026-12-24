import { useState } from "react";

const initialForm = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: ""
};

export default function ComplaintForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await onSubmit(form);
      setForm(initialForm);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Student Name
          <input name="studentName" value={form.studentName} onChange={handleChange} required />
        </label>
        <label>Roll Number
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required />
        </label>
        <label>Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>Category
          <select name="category" value={form.category} onChange={handleChange}>
            {["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"].map(item =>
              <option key={item}>{item}</option>
            )}
          </select>
        </label>
        <label className="full">Location
          <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Block A, Room 204" required />
        </label>
        <label className="full">Complaint Description
          <textarea name="description" value={form.description} onChange={handleChange}
            minLength="10" rows="5" required />
        </label>
      </div>
      <button className="primary-btn" disabled={busy}>{busy ? "Submitting..." : "Submit Complaint"}</button>
    </form>
  );
}
