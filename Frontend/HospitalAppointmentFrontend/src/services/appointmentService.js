import axios from "axios";

const API = "http://localhost:8080/appointment";

export const createAppointment = (appointment) => axios.post(`${API}/create`, appointment);
export const getAllAppointments = () => axios.get(`${API}/getall`);
export const getAppointmentById = (id) => axios.get(`${API}/get/${id}`);
export const getAppointmentsByDoctor = (doctorName) =>
  axios.get(`${API}/doctor/${encodeURIComponent(doctorName)}`);
export const updateAppointment = (id, appointment) => axios.put(`${API}/update/${id}`, appointment);
export const deleteAppointment = (id) => axios.delete(`${API}/delete/${id}`);
