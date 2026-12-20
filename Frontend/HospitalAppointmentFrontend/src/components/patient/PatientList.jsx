import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletePatient, getAllPatients } from "../../services/patientService";
import { ErrorMessage, Loading, getErrorMessage } from "../shared/Feedback";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPatients = async () => {
    try {
      setError("");
      const response = await getAllPatients();
      setPatients(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPatients(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete patient ${id}?`)) return;
    try {
      await deletePatient(id);
      setPatients((current) => current.filter((patient) => patient.patientId !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) return <Loading />;

  return (
    <>
      <div className="section-heading">
        <div><span className="eyebrow">PATIENT RECORDS</span><h1>Patients</h1><p>View and manage registered patients.</p></div>
        <Link className="btn btn-primary" to="/patients/new">+ Add Patient</Link>
      </div>
      <ErrorMessage message={error} />
      <div className="table-card">
        {patients.length === 0 ? <p className="empty-state">No patients found. Add your first patient.</p> : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Age</th><th>Gender</th><th>Actions</th></tr></thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.patientId}>
                    <td>#{patient.patientId}</td>
                    <td className="fw-semibold">{patient.patientName}</td>
                    <td>{patient.email}</td>
                    <td>{patient.phoneno}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td className="text-nowrap">
                      <Link className="btn btn-sm btn-outline-primary me-2" to={`/patients/edit/${patient.patientId}`}>Edit</Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(patient.patientId)}>Delete</button>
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
