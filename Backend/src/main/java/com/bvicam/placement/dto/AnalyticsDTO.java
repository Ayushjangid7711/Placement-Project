package com.bvicam.placement.dto;

import com.bvicam.placement.entity.Inquiry;
import lombok.Data;
import java.time.LocalDateTime;

public class AnalyticsDTO {

    @Data
    public static class PlacementStats {
        private long totalStudents;
        private long placed;
        private long unplaced;
        private double placementRate;
    }
}

class InquiryDTO {

    @Data
    public static class CreateRequest {
        private String fullName;
        private String email;
        private String subject;
        private String message;
    }

    @Data
    public static class Response {
        private Long id;
        private String sourceOrg;
        private String primaryContact;
        private String subject;
        private Inquiry.InquiryStatus status;
        private Inquiry.Priority priority;
        private LocalDateTime receivedAt;

        public static Response fromEntity(Inquiry i) {
            Response r = new Response();
            r.setId(i.getId());
            r.setSourceOrg(i.getSourceOrg());
            r.setPrimaryContact(i.getPrimaryContact());
            r.setSubject(i.getSubject());
            r.setStatus(i.getStatus());
            r.setPriority(i.getPriority());
            r.setReceivedAt(i.getReceivedAt());
            return r;
        }
    }
}
