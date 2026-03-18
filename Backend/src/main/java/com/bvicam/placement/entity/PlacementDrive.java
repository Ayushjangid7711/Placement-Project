package com.bvicam.placement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "placement_drives")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlacementDrive {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(nullable = false)
    private String position;

    @Column(name = "drive_date", nullable = false)
    private LocalDate driveDate;

    @Column(name = "min_cgpa")
    private Double minCgpa;

    @Column(name = "eligible_branches")
    private String eligibleBranches;

    private String description;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private DriveStatus status = DriveStatus.UPCOMING;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public enum DriveStatus {
        UPCOMING, ONGOING, COMPLETED, CANCELLED
    }
}
