package com.hospitalappointment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hospitalappointment.entity.Appointment;
import com.hospitalappointment.repository.HospitalAppointmentRepo;
@Service
public class HospitalAppointmentServiceImpl implements HospitalAppointmentServiceInt{
	@Autowired
	HospitalAppointmentRepo appointmentrepo;
	

	@Override
	public Appointment createAppointment(Appointment appointment) {
		// TODO Auto-generated method stub
		return appointmentrepo.save(appointment);
	}

	@Override
	public List<Appointment> getAppointment() {
		// TODO Auto-generated method stub
		return appointmentrepo.findAll();
	}

	@Override
	public Appointment getAppointment(Long appointmentId) {
		// TODO Auto-generated method stub
		return appointmentrepo.findById(appointmentId).get();
	}

	@Override
	public List<Appointment> getAppointment(String doctorName) {
		// TODO Auto-generated method stub
		return appointmentrepo.findByDoctorName(doctorName);
	}

	@Override
	public Appointment updateAppointment(Appointment appointment,Long appointmentId) {
		// TODO Auto-generated method stub
		Appointment upAppointment=getAppointment(appointmentId);
		upAppointment.setAppointmentDate(appointment.getAppointmentDate());
		upAppointment.setAppointmentTime(appointment.getAppointmentTime());
		upAppointment.setDoctorName(appointment.getDoctorName());
		upAppointment.setDepartment(appointment.getDepartment());
		upAppointment.setStatus(appointment.getStatus());
		upAppointment.setPatient(appointment.getPatient());
		return appointmentrepo.save(upAppointment);
	}

	@Override
	public void deleteAppointment(Long appointmentId) {
		// TODO Auto-generated method stub
		appointmentrepo.deleteById(appointmentId);;
		
	}
	

}
