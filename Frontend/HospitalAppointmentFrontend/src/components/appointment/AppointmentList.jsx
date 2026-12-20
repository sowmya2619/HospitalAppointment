import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteAppointment, getAllAppointments } from "../../services/appointmentService";
import { ErrorMessage, Loading, getErrorMessage } from "../shared/Feedback";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAppointments = async () => {
    try {
      setError("");
      const response = await getAllAppointments();
      setAppointments(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAppointments(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete appointment ${id}?`)) return;
    try {
      await deleteAppointment(id);
      setAppointments((current) => current.filter((item) => item.appointmentId !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) return <Loading />;

  return (
    <>
      <div className="section-heading">
        <div><span className="eyebrow">SCHEDULE</span><h1>Appointments</h1><p>View and manage patient appointments.</p></div>
        <Link className="btn btn-success" to="/appointments/new">+ Book Appointment</Link>
      </div>
      <ErrorMessage message={error} />
      <div className="table-card">
        {appointments.length === 0 ? <p className="empty-state">No appointments found. Book an appointment to get started.</p> : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead><tr><th>ID</th><th>Patient</th><th>Date</th><th>Time</th><th>Doctor</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {appointments.map((item) => (
                  <tr key={item.appointmentId}>
                    <td>#{item.appointmentId}</td>
                    <td>{item.patient?.patientName || `Patient #${item.patient?.patientId ?? "—"}`}</td>
                    <td>{item.appointmentDate}</td>
                    <td>{item.appointmentTime}</td>
                    <td className="fw-semibold">{item.doctorName}</td>
                    <td>{item.department}</td>
                    <td><span className={`status-pill ${String(item.status).toLowerCase()}`}>{item.status}</span></td>
                    <td className="text-nowrap">
                      <Link className="btn btn-sm btn-outline-primary me-2" to={`/appointments/edit/${item.appointmentId}`}>Edit</Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.appointmentId)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
