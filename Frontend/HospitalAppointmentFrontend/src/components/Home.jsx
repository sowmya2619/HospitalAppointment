import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero-card">
      <span className="eyebrow">HOSPITAL MANAGEMENT</span>
      <h1>Welcome to CarePoint</h1>
      <p className="hero-copy">
        Manage patient information and doctor appointments from one simple dashboard.
      </p>
      <div className="row g-4 mt-3">
        <div className="col-md-6">
          <div className="feature-card h-100">
            <div className="feature-icon patient-icon">♙</div>
            <h2>Patient Management</h2>
            <p>Register patients, view their details, update records and remove records when appropriate.</p>
            <div className="d-flex gap-2 flex-wrap">
              <Link className="btn btn-primary" to="/patients">View Patients</Link>
              <Link className="btn btn-outline-primary" to="/patients/new">Add Patient</Link>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="feature-card h-100">
            <div className="feature-icon appointment-icon">▦</div>
            <h2>Appointment Management</h2>
            <p>Create appointments for registered patients and manage doctor, department and status details.</p>
            <div className="d-flex gap-2 flex-wrap">
              <Link className="btn btn-success" to="/appointments">View Appointments</Link>
              <Link className="btn btn-outline-success" to="/appointments/new">Book Appointment</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="note-panel mt-4">
        <strong>Getting started:</strong> Add a patient first. When booking an appointment, select that patient from the list.
      </div>
    </section>
  );
}
