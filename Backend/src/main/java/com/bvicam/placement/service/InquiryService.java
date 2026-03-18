package com.bvicam.placement.service;

import com.bvicam.placement.entity.Inquiry;
import com.bvicam.placement.repository.InquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InquiryService {

    @Autowired
    private InquiryRepository inquiryRepository;

    // Submit contact form (public)
    public Inquiry createInquiry(String fullName, String email, String subject, String message) {
        Inquiry inquiry = Inquiry.builder()
                .sourceOrg("Contact Form")
                .primaryContact(fullName)
                .contactEmail(email)
                .subject(subject)
                .message(message)
                .status(Inquiry.InquiryStatus.UNREAD)
                .priority(Inquiry.Priority.NORMAL)
                .build();
        return inquiryRepository.save(inquiry);
    }

    // Admin: Get all inquiries
    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAllByOrderByReceivedAtDesc();
    }

    // Admin: Update inquiry status
    public Inquiry updateStatus(Long id, Inquiry.InquiryStatus status) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));
        inquiry.setStatus(status);
        return inquiryRepository.save(inquiry);
    }

    // Admin: Update priority
    public Inquiry updatePriority(Long id, Inquiry.Priority priority) {
        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found"));
        inquiry.setPriority(priority);
        return inquiryRepository.save(inquiry);
    }
}
