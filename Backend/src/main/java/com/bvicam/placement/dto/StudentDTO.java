package com.bvicam.placement.dto;

import com.bvicam.placement.entity.Student;
import lombok.Data;
import java.time.LocalDateTime;

public class StudentDTO {

    @Data
    public static class Response {
        private Long id;
        private String fullName;
        private String enrollmentNo;
        private String email;
        private String phone;
        private String branch;
        private String department;
        private String specialization;
        private String academicYear;
        private Double cgpa;
        private String skills;
        private boolean hasResume;
        private Student.PlacementStatus placementStatus;
        private Integer profileStrength;
        private boolean isEligible;
        private LocalDateTime createdAt;

        public static Response fromEntity(Student s) {
            Response r = new Response();
            r.setId(s.getId());
            r.setFullName(s.getFullName());
            r.setEnrollmentNo(s.getEnrollmentNo());
            r.setEmail(s.getEmail());
            r.setPhone(s.getPhone());
            r.setBranch(s.getBranch());
            r.setDepartment(s.getDepartment());
            r.setSpecialization(s.getSpecialization());
            r.setAcademicYear(s.getAcademicYear());
            r.setCgpa(s.getCgpa());
            r.setSkills(s.getSkills());
            r.setHasResume(s.getResumePath() != null && !s.getResumePath().isEmpty());
            r.setPlacementStatus(s.getPlacementStatus());
            r.setProfileStrength(s.getProfileStrength());
            r.setEligible(s.isEligible());
            r.setCreatedAt(s.getCreatedAt());
            return r;
        }
    }

    @Data
    public static class FilterRequest {
        private String branch;
        private String academicYear;
        private String department;
        private Double minCgpa;
        private Student.PlacementStatus placementStatus;
    }

    @Data
    public static class DashboardStats {
        private Long appliedRoles;
        private Long interviewCalls;
        private Integer profileStrength;
        private boolean eligibility;
        private String placementStatus;
    }
}
