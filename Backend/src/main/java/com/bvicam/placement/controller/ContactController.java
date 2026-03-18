package com.bvicam.placement.controller;

import com.bvicam.placement.entity.Inquiry;
import com.bvicam.placement.service.InquiryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private InquiryService inquiryService;

    // PUBLIC - POST /api/contact
    @PostMapping
    public ResponseEntity<?> submitContact(@RequestBody Map<String, String> body) {
        inquiryService.createInquiry(
                body.get("fullName"),
                body.get("email"),
                body.get("subject"),
                body.get("message")
        );
        return ResponseEntity.ok(Map.of("message", "Message sent successfully"));
    }

    // ADMIN - GET /api/contact/inquiries
    @GetMapping("/inquiries")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    // ADMIN - PUT /api/contact/inquiries/{id}/status
    @PutMapping("/inquiries/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(inquiryService.updateStatus(id, Inquiry.InquiryStatus.valueOf(status)));
    }

    // ADMIN - PUT /api/contact/inquiries/{id}/priority
    @PutMapping("/inquiries/{id}/priority")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updatePriority(
            @PathVariable Long id,
            @RequestParam String priority) {
        return ResponseEntity.ok(inquiryService.updatePriority(id, Inquiry.Priority.valueOf(priority)));
    }
}
