package com.hospitalappointment.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hospitalappointment.entity.Patient;

@Service
public interface HospitalPatientServiceInt {
	public abstract Patient createPatient(Patient patient);
	public abstract Patient getPatient(Long patientId);
	public abstract List<Patient> getPatient();
	public abstract List<Patient> getPatient(int age);
	public abstract Patient updatePatient(Patient patient,Long patientId);
	public abstract void deletePatient(Long patientId);
	

}
