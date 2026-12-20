import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getAllPatients } from "../../services/patientService";
import { createAppointment, getAppointmentById, updateAppointment } from "../../services/appointmentService";
import { ErrorMessage, getErrorMessage } from "../shared/Feedback";

const initialForm = {
  appointmentDate: "",
  appointmentTime: "",
  doctorName: "",
  department: "",
  status: "Pending",
  patientId: ""
};

export default function AppointmentForm() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(appointmentId);
  const [form, setForm] = useState(initialForm);
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAllPatients()
      .then(({ data }) => setPatients(Array.isArray(data) ? data : []))
      .catch((err) => setError(getErrorMessage(err)));
    if (editing) {
      getAppointmentById(appointmentId)
        .then(({ data }) => setForm({
          appointmentDate: data.appointmentDate ?? "",
          appointmentTime: data.appointmentTime ?? "",
          doctorName: data.doctorName ?? "",
          department: data.department ?? "",
          status: data.status ?? "Pending",
          patientId: data.patient?.patientId ? String(data.patient.patientId) : ""
        }))
        .catch((err) => setError(getErrorMessage(err)));
    }
  }, [editing, appointmentId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.patientId) {
      setError("Please select a patient before saving the appointment.");
      return;
    }
    setSaving(true);
    const payload = {
      appointmentDate: form.appointmentDate,
      appointmentTime: form.appointmentTime,
      doctorName: form.doctorName,
      department: form.department,
      status: form.status,
      patient: { patientId: Number(form.patientId) }
    };
    try {
      if (editing) await updateAppointment(appointmentId, payload);
      else await createAppointment(payload);
      navigate("/appointments");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="form-card">
      <div className="section-heading compact">
        <div><span className="eyebrow">APPOINTMENT DETAILS</span><h1>{editing ? "Update Appointment" : "Book Appointment"}</h1><p>Select a registered patient and enter appointment details.</p></div>
        <Link className="btn btn-outline-secondary" to="/appointments">Back</Link>
      </div>
      <ErrorMessage message={error} />
      {patients.length === 0 && <div className="alert alert-warning">No patients are available. Please register a patient first.</div>}
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Patient *</label>
            <select className="form-select" name="patientId" value={form.patientId} onChange={handleChange} required>
              <option value="">Select patient</option>
              {patients.map((patient) => <option key={patient.patientId} value={patient.patientId}>{patient.patientName} (ID: {patient.patientId})</option>)}
            </select>
          </div>
          <div className="col-md-6"><label className="form-label">Doctor name *</label><input className="form-control" name="doctorName" value={form.doctorName} onChange={handleChange} placeholder="Dr. Ravi" required /></div>
          <div className="col-md-6"><label className="form-label">Appointment date *</label><input className="form-control" type="date" name="appointmentDate" value={form.appointmentDate} onChange={handleChange} required /></div>
          <div className="col-md-6"><label className="form-label">Appointment time *</label><input className="form-control" type="time" name="appointmentTime" value={form.appointmentTime} onChange={handleChange} required /></div>
          <div className="col-md-6"><label className="form-label">Department *</label><select className="form-select" name="department" value={form.department} onChange={handleChange} required><option value="">Select department</option><option>Cardiology</option><option>Dermatology</option><option>General Medicine</option><option>Neurology</option><option>Orthopedics</option><option>Pediatrics</option><option>Other</option></select></div>
          <div className="col-md-6"><label className="form-label">Status *</label><select className="form-select" name="status" value={form.status} onChange={handleChange} required><option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select></div>
        </div>
        <div className="form-actions"><button className="btn btn-success" disabled={saving || patients.length === 0}>{saving ? "Saving..." : editing ? "Update Appointment" : "Book Appointment"}</button><Link className="btn btn-light" to="/appointments">Cancel</Link></div>
      </form>
    </div>
  );
}
