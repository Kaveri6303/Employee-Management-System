package com.example.demoForTest.controller;

import org.springframework.web.bind.annotation.RestController;


import com.example.demoForTest.entity.Employe;
import com.example.demoForTest.repo.EmployeRepo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class EmployeController {
	
	@Autowired
	//package from repo we must import here interface and refernces
	EmployeRepo employeRepo;
	
	
	@PostMapping("/api/employe")
	
//	public void saveEmploye(@RequestBody Employe employe) {
//		System.out.println(employe);
//		
//	}
	
	public   ResponseEntity<Employe>  saveEmploye(@RequestBody Employe employe) {
		return new ResponseEntity<>(employeRepo.save(employe),HttpStatus.CREATED);
		
	}
	
	
	@GetMapping("/api/employe")
	public ResponseEntity<List<Employe>> getEmploye(){
		return new ResponseEntity<>(employeRepo.findAll(),HttpStatus.OK);
	}
	
	@GetMapping("/api/employe/{id}")
	public ResponseEntity<Employe>getEmploye(@PathVariable long id){
		Optional<Employe> employe = employeRepo.findById(id);
		if(employe.isPresent()) {
			return new ResponseEntity<>(employe.get(),HttpStatus.OK);
		}else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		
	}
	
	
	@PutMapping("/api/employe/{id}")
	public ResponseEntity<Employe> updateEmploye(@PathVariable long id,@RequestBody Employe emp){
		Optional<Employe> employe = employeRepo.findById(id);
		if(employe.isPresent()) {
			employe.get().setEmployeName(emp.getEmployeName());
			employe.get().setEmployeRole(emp.getEmployeRole());
			employe.get().setEmployeEmail(emp.getEmployeEmail());
			employe.get().setAddress(emp.getAddress());
			return new ResponseEntity<>(employeRepo.save(employe.get()),HttpStatus.OK);
		}else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		
	}
	
	
	@DeleteMapping("/api/employe/{id}")
	public ResponseEntity<Void> deleteEmploye(@PathVariable long id){
		Optional<Employe> employe = employeRepo.findById(id);
		if(employe.isPresent()) {
			employeRepo.deleteById(id);
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		}else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
		
		
	}
	
	

}
