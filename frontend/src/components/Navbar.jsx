export default function Navbar({ page, setPage }) {
  const links = [
    ["dashboard", "Dashboard"],
    ["submit", "Submit Complaint"],
    ["complaints", "All Complaints"]
  ];

  return (
    <header className="navbar">
      <div className="brand" onClick={() => setPage("dashboard")}>CampusCare</div>
      <nav>
        {links.map(([key, label]) => (
          <button key={key} className={page === key ? "nav-link active" : "nav-link"}
            onClick={() => setPage(key)}>{label}</button>
        ))}
      </nav>
    </header>
  );
}
