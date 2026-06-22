package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
@RequestMapping("/students")
public class StudentController {
	@Autowired
	private StudentService service;
	// CREATE
	@PostMapping
	public Student saveStudent(@RequestBody Student student) {
	return service.saveStudent(student);
	}
	// READ ALL
	@GetMapping
	public List<Student> getAllStudents() {
	return service.getAllStudents();
	}
	// READ BY ID
	@GetMapping("/{id}")
	public Student getStudentById(@PathVariable Long id) {
	return service.getStudentById(id);
	}
	// UPDATE
	@PutMapping("/{id}")
	public Student updateStudent(@PathVariable Long id,@RequestBody Student student) {
	return service.updateStudent(id, student);
	}
	// DELETE
	@DeleteMapping("/{id}")
	public String deleteStudent(@PathVariable Long id) {
	service.deleteStudent(id);
	return "Student Deleted Successfully";
	}


}
