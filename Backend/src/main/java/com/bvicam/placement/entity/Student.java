package com.bvicam.placement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(name = "enrollment_no", unique = true, nullable = false)
    private String enrollmentNo;

    @Column(name = "email", nullable = false)
    private String email;

    private String phone;

    private String branch;     
    private String department;
    private String specialization;

    @Column(name = "academic_year")
    private String academicYear;  

    @Column(name = "cgpa")
    private Double cgpa;

    private String skills;        

    @Column(name = "resume_path")
    private String resumePath;

    @Column(name = "placement_status", length = 50)
    @Enumerated(EnumType.STRING)
    private PlacementStatus placementStatus = PlacementStatus.UNPLACED;

    @Column(name = "profile_strength")
    private Integer profileStrength = 0;

    @Column(name = "is_eligible")
    private boolean isEligible = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public enum PlacementStatus {
        PLACED, UNPLACED
    }
}
