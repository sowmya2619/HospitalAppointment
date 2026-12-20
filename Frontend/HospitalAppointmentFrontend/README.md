# CarePoint - Hospital Appointment Management Frontend

React + Vite frontend for the Spring Boot Hospital Appointment Management System.

## Requirements
- Node.js and npm
- Spring Boot backend running on `http://localhost:8080`
- Backend patient and appointment controller endpoints matching the URLs below

## Run
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Backend endpoints expected

### Patient
- `POST /patient/create`
- `GET /patient/getall`
- `GET /patient/get/{patientId}`
- `GET /patient/age/{age}`
- `PUT /patient/update/{patientId}`
- `DELETE /patient/delete/{patientId}`

### Appointment
- `POST /appointment/create`
- `GET /appointment/getall`
- `GET /appointment/get/{appointmentId}`
- `GET /appointment/doctor/{doctorName}`
- `PUT /appointment/update/{appointmentId}`
- `DELETE /appointment/delete/{appointmentId}`

The Axios base URLs are currently set in:
- `src/services/patientService.js`
- `src/services/appointmentService.js`

Change `http://localhost:8080` there if your backend uses another host or port.

## Appointment relationship payload
The current backend service saves the `Appointment` object directly. The frontend sends the selected patient as a nested reference:
```json
{
  "appointmentDate": "2026-12-22",
  "appointmentTime": "10:30:00",
  "doctorName": "Dr. Ravi",
  "department": "Cardiology",
  "status": "Pending",
  "patient": { "patientId": 1 }
}
```

## Important backend notes
1. The Patient entity in the shared backend code uses the Java property `phoneno`; this frontend sends and reads `phoneno`.
2. The Appointment entity is expected to expose `appointmentId`, `appointmentDate`, `appointmentTime`, `doctorName`, `department`, `status`, and `patient`.
3. If the two entities have a bidirectional `@OneToMany` / `@ManyToOne` relationship, returning entities directly as JSON can cause infinite recursion. Configure Jackson serialization (for example, `@JsonIgnore` on the `Patient.appointments` collection, or use DTOs) before testing the endpoints.
4. In `HospitalAppointmentServiceImpl`, `appointment.setPatient(...)` is not called on create because the submitted JSON already contains the patient reference. For stronger validation, update the service to load the patient by ID from `HospitalPatientRepo` and assign that managed Patient before saving.
5. Ensure the backend CORS origin allows `http://localhost:5173`.
