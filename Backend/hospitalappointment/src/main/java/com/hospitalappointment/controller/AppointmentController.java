
package com.hospitalappointment.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.hospitalappointment.entity.Appointment;
import com.hospitalappointment.service.HospitalAppointmentServiceInt;

@RestController
@RequestMapping("/appointment")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    HospitalAppointmentServiceInt appointmentservice;

    // Create Appointment
    @PostMapping("/create")
    public Appointment createAppointment(
            @RequestBody Appointment appointment) {

        return appointmentservice.createAppointment(appointment);
    }

    // Get All Appointments
    @GetMapping("/getall")
    public List<Appointment> getAppointment() {
        return appointmentservice.getAppointment();
    }

    // Get Appointment By ID
    @GetMapping("/get/{appointmentId}")
    public Appointment getAppointment(
            @PathVariable Long appointmentId) {

        return appointmentservice.getAppointment(appointmentId);
    }

    // Get Appointments By Doctor Name
    @GetMapping("/doctor/{doctorName}")
    public List<Appointment> getAppointment(
            @PathVariable String doctorName) {

        return appointmentservice.getAppointment(doctorName);
    }

    // Update Appointment
    @PutMapping("/update/{appointmentId}")
    public Appointment updateAppointment(
            @RequestBody Appointment appointment,
            @PathVariable Long appointmentId) {

        return appointmentservice.updateAppointment(
                appointment, appointmentId);
    }

    // Delete Appointment
    @DeleteMapping("/delete/{appointmentId}")
    public String deleteAppointment(
            @PathVariable Long appointmentId) {

        appointmentservice.deleteAppointment(appointmentId);

        return "Appointment deleted successfully";
    }
}
