package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService {
	@Autowired
	private StudentRepository repository;
	// CREATE
	public Student saveStudent(Student student) {
	return repository.save(student);
	}
	// READ ALL
	public List<Student> getAllStudents() {
	return repository.findAll();
	}
	// READ BY ID
	public Student getStudentById(Long id) {
	return repository.findById(id).orElse(null);
	}
	// UPDATE
	public Student updateStudent(Long id, Student student) {
		Student existingStudent = repository.findById(id).orElse(null);
		if(existingStudent != null) {
		existingStudent.setStudentName(student.getStudentName());
		existingStudent.setEmail(student.getEmail());
		existingStudent.setDob(student.getDob());
		existingStudent.setPhone(student.getPhone());
		existingStudent.setAddress(student.getAddress());
		existingStudent.setCourse(student.getCourse());
		existingStudent.setYearOfPassout(student.getYearOfPassout());
		return repository.save(existingStudent);
	}
		return null;
	}
	
	
	// DELETE
	public void deleteStudent(Long id) {
	repository.deleteById(id);
	}

}
