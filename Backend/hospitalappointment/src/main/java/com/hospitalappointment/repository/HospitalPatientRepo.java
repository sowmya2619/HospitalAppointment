package com.hospitalappointment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hospitalappointment.entity.Patient;

public interface HospitalPatientRepo  extends JpaRepository<Patient,Long>{

	List<Patient> findByAge(int age);

}
