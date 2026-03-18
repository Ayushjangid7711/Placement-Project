package com.bvicam.placement.dto;

import com.bvicam.placement.entity.PlacementDrive;
import com.bvicam.placement.entity.Application;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class DriveDTO {

    @Data
    public static class CreateRequest {
        private Long companyId;
        private String position;
        private LocalDate driveDate;
        private Double minCgpa;
        private String eligibleBranches;
        private String description;
    }

    @Data
    public static class Response {
        private Long id;
        private String companyName;
        private String position;
        private LocalDate driveDate;
        private Double minCgpa;
        private String eligibleBranches;
        private String description;
        private PlacementDrive.DriveStatus status;
        private LocalDateTime createdAt;

        public static Response fromEntity(PlacementDrive d) {
            Response r = new Response();
            r.setId(d.getId());
            r.setCompanyName(d.getCompany().getCompanyName());
            r.setPosition(d.getPosition());
            r.setDriveDate(d.getDriveDate());
            r.setMinCgpa(d.getMinCgpa());
            r.setEligibleBranches(d.getEligibleBranches());
            r.setDescription(d.getDescription());
            r.setStatus(d.getStatus());
            r.setCreatedAt(d.getCreatedAt());
            return r;
        }
    }
}

class ApplicationDTO {

    @Data
    public static class Response {
        private Long id;
        private Long studentId;
        private String studentName;
        private Long driveId;
        private String companyName;
        private String position;
        private Application.ApplicationStatus status;
        private LocalDateTime appliedAt;

        public static Response fromEntity(Application a) {
            Response r = new Response();
            r.setId(a.getId());
            r.setStudentId(a.getStudent().getId());
            r.setStudentName(a.getStudent().getFullName());
            r.setDriveId(a.getDrive().getId());
            r.setCompanyName(a.getDrive().getCompany().getCompanyName());
            r.setPosition(a.getDrive().getPosition());
            r.setStatus(a.getStatus());
            r.setAppliedAt(a.getAppliedAt());
            return r;
        }
    }
}
