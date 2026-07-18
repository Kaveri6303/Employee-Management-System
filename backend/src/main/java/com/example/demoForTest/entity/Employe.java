package com.example.demoForTest.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Employe {
	
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)

	private long id;
	private String employeName;
	private String employeRole;
	private String employeEmail;
	private String address;
	
	
	public long getId() {
		return id;
	}
	public void setId(long id) {
		this.id = id;
	}
	public String getEmployeName() {
		return employeName;
	}
	public void setEmployeName(String employeName) {
		this.employeName = employeName;
	}
	public String getEmployeRole() {
		return employeRole;
	}
	public void setEmployeRole(String employeRole) {
		this.employeRole = employeRole;
	}
	public String getEmployeEmail() {
		return employeEmail;
	}
	public void setEmployeEmail(String employeEmail) {
		this.employeEmail = employeEmail;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		 this.address = address;
	}
	
	public Employe() {
		
	}
	
	@Override
	public String toString() {
		return "Employe [id=" + id + ", employeName=" + employeName + ", employeRole=" + employeRole + ", employeEmail="
				+ employeEmail + ", address=" + address + "]";
	}
	
	
	
	

}
