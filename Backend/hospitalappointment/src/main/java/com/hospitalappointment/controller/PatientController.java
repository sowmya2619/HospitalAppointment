
package com.hospitalappointment.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.hospitalappointment.entity.Patient;
import com.hospitalappointment.service.HospitalPatientServiceInt;

@RestController
@RequestMapping("/patient")
@CrossOrigin(origins = "http://localhost:5173")
public class PatientController {

    @Autowired
    HospitalPatientServiceInt patientservice;

    // Create Patient
    @PostMapping("/create")
    public Patient createPatient(@RequestBody Patient patient) {
        return patientservice.createPatient(patient);
    }

    // Get All Patients
    @GetMapping("/getall")
    public List<Patient> getPatient() {
        return patientservice.getPatient();
    }

    // Get Patient By ID
    @GetMapping("/get/{patientId}")
    public Patient getPatient(@PathVariable Long patientId) {
        return patientservice.getPatient(patientId);
    }

    // Get Patients By Age
    @GetMapping("/age/{age}")
    public List<Patient> getPatient(@PathVariable int age) {
        return patientservice.getPatient(age);
    }

    // Update Patient
    @PutMapping("/update/{patientId}")
    public Patient updatePatient(
            @RequestBody Patient patient,
            @PathVariable Long patientId) {

        return patientservice.updatePatient(patient, patientId);
    }

    // Delete Patient
    @DeleteMapping("/delete/{patientId}")
    public String deletePatient(@PathVariable Long patientId) {

        patientservice.deletePatient(patientId);

        return "Patient deleted successfully";
    }
}
