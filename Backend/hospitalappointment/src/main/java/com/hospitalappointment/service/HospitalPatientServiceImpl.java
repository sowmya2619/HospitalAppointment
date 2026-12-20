
package com.hospitalappointment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hospitalappointment.entity.Patient;
import com.hospitalappointment.repository.HospitalPatientRepo;

@Service
public class HospitalPatientServiceImpl implements HospitalPatientServiceInt {

    @Autowired
    HospitalPatientRepo patientrepo;

    // Create Patient
    @Override
    public Patient createPatient(Patient patient) {
        return patientrepo.save(patient);
    }

    // Get Patient By ID
    @Override
    public Patient getPatient(Long patientId) {
        return patientrepo.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
    }

    // Get All Patients
    @Override
    public List<Patient> getPatient() {
        return patientrepo.findAll();
    }

    // Get Patients By Age
    @Override
    public List<Patient> getPatient(int age) {
        return patientrepo.findByAge(age);
    }

    // Update Patient
    @Override
    public Patient updatePatient(Patient patient, Long patientId) {

        Patient upPatient = patientrepo.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        upPatient.setPatientName(patient.getPatientName());
        upPatient.setEmail(patient.getEmail());
        upPatient.setPhoneno(patient.getPhoneno());
        upPatient.setAge(patient.getAge());
        upPatient.setGender(patient.getGender());

        return patientrepo.save(upPatient);
    }

    // Delete Patient
    @Override
    public void deletePatient(Long patientId) {

        Patient patient = patientrepo.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        patientrepo.delete(patient);
    }
}
