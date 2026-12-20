import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import PatientList from "./components/patient/PatientList";
import PatientForm from "./components/patient/PatientForm";
import AppointmentList from "./components/appointment/AppointmentList";
import AppointmentForm from "./components/appointment/AppointmentForm";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<PatientList />} />
          <Route path="/patients/new" element={<PatientForm />} />
          <Route path="/patients/edit/:patientId" element={<PatientForm />} />
          <Route path="/appointments" element={<AppointmentList />} />
          <Route path="/appointments/new" element={<AppointmentForm />} />
          <Route path="/appointments/edit/:appointmentId" element={<AppointmentForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="app-footer">CarePoint Hospital Appointment Management System</footer>
    </>
  );
}
