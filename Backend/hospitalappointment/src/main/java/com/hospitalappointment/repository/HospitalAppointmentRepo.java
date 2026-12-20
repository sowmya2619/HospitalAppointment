package com.hospitalappointment.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hospitalappointment.entity.Appointment;

@Repository
public interface HospitalAppointmentRepo
        extends JpaRepository<Appointment, Long> {

	List<Appointment> findByDoctorName(String doctorName);

    

}
