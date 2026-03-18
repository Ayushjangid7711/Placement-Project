package com.bvicam.placement.dto;

import com.bvicam.placement.entity.Company;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.time.LocalDateTime;

public class CompanyDTO {

    @Data
    public static class RegisterRequest {
        @NotBlank(message = "Company name is required")
        private String companyName;

        @NotBlank(message = "Industry is required")
        private String industry;

        private String website;

        @NotBlank(message = "HR name is required")
        private String hrName;

        @NotBlank(message = "HR email is required")
        @Email(message = "Invalid email format")
        private String hrEmail;

        private String hrPhone;

        @NotBlank(message = "Password is required")
        private String password;
    }

    @Data
    public static class Response {
        private Long id;
        private String companyName;
        private String industry;
        private String website;
        private String hrName;
        private String hrEmail;
        private String hrPhone;
        private Company.VerificationStatus status;
        private LocalDateTime registeredAt;

        public static Response fromEntity(Company c) {
            Response r = new Response();
            r.setId(c.getId());
            r.setCompanyName(c.getCompanyName());
            r.setIndustry(c.getIndustry());
            r.setWebsite(c.getWebsite());
            r.setHrName(c.getHrName());
            r.setHrEmail(c.getHrEmail());
            r.setHrPhone(c.getHrPhone());
            r.setStatus(c.getStatus());
            r.setRegisteredAt(c.getRegisteredAt());
            return r;
        }
    }
}
