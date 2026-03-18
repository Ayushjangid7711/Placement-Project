package com.bvicam.placement.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inquiries")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "source_org", nullable = false)
    private String sourceOrg;

    @Column(name = "primary_contact", nullable = false)
    private String primaryContact;

    @Column(name = "contact_email")
    private String contactEmail;

    private String subject;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private InquiryStatus status = InquiryStatus.UNREAD;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private Priority priority = Priority.NORMAL;

    @Column(name = "received_at")
    private LocalDateTime receivedAt;

    @PrePersist
    protected void onCreate() {
        receivedAt = LocalDateTime.now();
    }

    public enum InquiryStatus {
        UNREAD, READ, REPLIED
    }

    public enum Priority {
        NORMAL, URGENT
    }
}
