import ComplaintForm from "../components/ComplaintForm";

export default function SubmitComplaint({ onSubmit }) {
  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">NEW REQUEST</p><h1>Submit a Complaint</h1>
        <p className="muted">Tell us about the facility issue you are facing.</p></div></div>
      <ComplaintForm onSubmit={onSubmit} />
    </section>
  );
}
