import axios from "axios";

const API = "http://localhost:8080/patient";

export const createPatient = (patient) => axios.post(`${API}/create`, patient);
export const getAllPatients = () => axios.get(`${API}/getall`);
export const getPatientById = (id) => axios.get(`${API}/get/${id}`);
export const getPatientsByAge = (age) => axios.get(`${API}/age/${age}`);
export const updatePatient = (id, patient) => axios.put(`${API}/update/${id}`, patient);
export const deletePatient = (id) => axios.delete(`${API}/delete/${id}`);
