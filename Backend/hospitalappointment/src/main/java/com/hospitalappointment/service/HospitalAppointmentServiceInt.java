package com.hospitalappointment.service;

import java.util.List;

import com.hospitalappointment.entity.Appointment;

public interface HospitalAppointmentServiceInt {
	public abstract Appointment createAppointment(Appointment appointment);
	public abstract List<Appointment> getAppointment();
	public abstract Appointment getAppointment(Long appointmentId);
	public abstract List<Appointment> getAppointment(String doctorName);
	public abstract Appointment updateAppointment(Appointment appointment,Long appointmentId);
	public abstract void deleteAppointment(Long appointmentId);
	

}
