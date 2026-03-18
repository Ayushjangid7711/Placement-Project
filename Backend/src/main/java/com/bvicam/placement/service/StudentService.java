package com.bvicam.placement.service;

import com.bvicam.placement.dto.StudentDTO;
import com.bvicam.placement.entity.Student;
import com.bvicam.placement.repository.ApplicationRepository;
import com.bvicam.placement.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    // Get all students (admin/company)
    public List<StudentDTO.Response> getAllStudents() {
        return studentRepository.findAll().stream()
                .map(StudentDTO.Response::fromEntity)
                .collect(Collectors.toList());
    }

    // Filter students (company HR use)
    public List<StudentDTO.Response> getFilteredStudents(StudentDTO.FilterRequest filter) {
        return studentRepository.findWithFilters(
                filter.getBranch(),
                filter.getAcademicYear(),
                filter.getDepartment(),
                filter.getMinCgpa(),
                filter.getPlacementStatus()
        ).stream().map(StudentDTO.Response::fromEntity).collect(Collectors.toList());
    }

    // Get student by user ID
    public StudentDTO.Response getStudentByUserId(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return StudentDTO.Response.fromEntity(student);
    }

    // Get student dashboard stats
    public StudentDTO.DashboardStats getStudentDashboard(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        StudentDTO.DashboardStats stats = new StudentDTO.DashboardStats();
        stats.setAppliedRoles(applicationRepository.countByStudentId(student.getId()));
        stats.setInterviewCalls(
            applicationRepository.findByStudentId(student.getId()).stream()
                .filter(a -> a.getStatus() == com.bvicam.placement.entity.Application.ApplicationStatus.INTERVIEW_SCHEDULED)
                .count()
        );
        stats.setProfileStrength(student.getProfileStrength());
        stats.setEligibility(student.isEligible());
        stats.setPlacementStatus(student.getPlacementStatus().name());
        return stats;
    }

    // Upload resume
    public String uploadResume(Long userId, MultipartFile file) throws IOException {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);

        String filename = student.getEnrollmentNo() + "_resume_" + System.currentTimeMillis()
                + getExtension(file.getOriginalFilename());
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        student.setResumePath(filePath.toString());
        studentRepository.save(student);

        return filename;
    }

    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) return ".pdf";
        return filename.substring(filename.lastIndexOf("."));
    }
}
