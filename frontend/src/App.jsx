import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import { createComplaint, deleteComplaint } from "./services/complaint.service";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [notice, setNotice] = useState("");

  const submit = async (form) => {
    try {
      await createComplaint(form);
      setNotice("Complaint submitted successfully!");
      setRefreshKey(x => x + 1);
      setPage("complaints");
    } catch (error) {
      setNotice(error.message);
      throw error;
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      setRefreshKey(x => x + 1);
      setNotice("Complaint deleted.");
    } catch (error) { setNotice(error.message); }
  };

  const view = (id) => { setSelectedId(id); setPage("details"); };

  return (
    <>
      <Navbar page={page} setPage={(next) => { setNotice(""); setPage(next); }} />
      <main className="container">
        {notice && <div className="notice">{notice}<button onClick={() => setNotice("")}>×</button></div>}
        {page === "dashboard" && <Dashboard key={refreshKey} />}
        {page === "submit" && <SubmitComplaint onSubmit={submit} />}
        {page === "complaints" && <Complaints refreshKey={refreshKey} onView={view} onDelete={remove} />}
        {page === "details" && selectedId && <ComplaintDetails id={selectedId}
          onBack={() => setPage("complaints")} onUpdated={() => setRefreshKey(x => x + 1)} />}
      </main>
      <footer>
        Campus Facility Complaint Management System
        <span>Akshansh Kumar Panwar | Roll No: 2500320100134</span>
      </footer>
    </>
  );
}
