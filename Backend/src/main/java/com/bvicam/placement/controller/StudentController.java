package com.bvicam.placement.controller;

import com.bvicam.placement.dto.StudentDTO;
import com.bvicam.placement.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // ADMIN/COMPANY - GET /api/students/data  (with optional filters)
    @GetMapping("/data")
    @PreAuthorize("hasAnyRole('ADMIN','COMPANY')")
    public ResponseEntity<?> getStudentData(
            @RequestParam(required = false) String branch,
            @RequestParam(required = false) String academicYear,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) Double minCgpa,
            @RequestParam(required = false) String placementStatus) {

        StudentDTO.FilterRequest filter = new StudentDTO.FilterRequest();
        filter.setBranch(branch);
        filter.setAcademicYear(academicYear);
        filter.setDepartment(department);
        filter.setMinCgpa(minCgpa);
        if (placementStatus != null) {
            filter.setPlacementStatus(
                com.bvicam.placement.entity.Student.PlacementStatus.valueOf(placementStatus));
        }
        return ResponseEntity.ok(studentService.getFilteredStudents(filter));
    }

    // STUDENT - GET /api/students/profile/{userId}
    @GetMapping("/profile/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentByUserId(userId));
    }

    // STUDENT - GET /api/students/dashboard/{userId}
    @GetMapping("/dashboard/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public ResponseEntity<?> getDashboard(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentDashboard(userId));
    }

    // STUDENT - POST /api/students/resume/{userId}
    @PostMapping("/resume/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public ResponseEntity<?> uploadResume(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file) {
        try {
            String filename = studentService.uploadResume(userId, file);
            return ResponseEntity.ok("Resume uploaded: " + filename);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Upload failed: " + e.getMessage());
        }
    }
}
