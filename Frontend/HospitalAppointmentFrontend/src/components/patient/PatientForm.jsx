import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createPatient, getPatientById, updatePatient } from "../../services/patientService";
import { ErrorMessage, getErrorMessage } from "../shared/Feedback";

const initialForm = { patientName: "", email: "", phoneno: "", age: "", gender: "" };

export default function PatientForm() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(patientId);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!editing) return;
    getPatientById(patientId)
      .then(({ data }) => setForm({
        patientName: data.patientName ?? "",
        email: data.email ?? "",
        phoneno: data.phoneno ?? "",
        age: data.age ?? "",
        gender: data.gender ?? ""
      }))
      .catch((err) => setError(getErrorMessage(err)));
  }, [editing, patientId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    const payload = { ...form, age: Number(form.age) };
    try {
      if (editing) await updatePatient(patientId, payload);
      else await createPatient(payload);
      navigate("/patients");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="form-card">
      <div className="section-heading compact">
        <div><span className="eyebrow">PATIENT DETAILS</span><h1>{editing ? "Update Patient" : "Register Patient"}</h1><p>Enter the patient's information below.</p></div>
        <Link className="btn btn-outline-secondary" to="/patients">Back</Link>
      </div>
      <ErrorMessage message={error} />
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6"><label className="form-label">Patient name *</label><input className="form-control" name="patientName" value={form.patientName} onChange={handleChange} required /></div>
          <div className="col-md-6"><label className="form-label">Email *</label><input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} required /></div>
          <div className="col-md-6"><label className="form-label">Phone number *</label><input className="form-control" type="tel" name="phoneno" value={form.phoneno} onChange={handleChange} required /></div>
          <div className="col-md-3"><label className="form-label">Age *</label><input className="form-control" type="number" min="0" max="120" name="age" value={form.age} onChange={handleChange} required /></div>
          <div className="col-md-3"><label className="form-label">Gender *</label><select className="form-select" name="gender" value={form.gender} onChange={handleChange} required><option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select></div>
        </div>
        <div className="form-actions"><button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : editing ? "Update Patient" : "Save Patient"}</button><Link className="btn btn-light" to="/patients">Cancel</Link></div>
      </form>
    </div>
  );
}
