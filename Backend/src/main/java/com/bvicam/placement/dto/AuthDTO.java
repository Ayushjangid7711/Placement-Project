package com.bvicam.placement.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public class AuthDTO {

    @Data
    public static class LoginRequest {
        @NotBlank(message = "Username is required")
        private String username;

        @NotBlank(message = "Password is required")
        private String password;
    }

    @Data
    public static class LoginResponse {
        private String token;
        private String role;
        private String username;
        private Long userId;
        private String message;

        public LoginResponse(String token, String role, String username, Long userId) {
            this.token = token;
            this.role = role;
            this.username = username;
            this.userId = userId;
            this.message = "Login successful";
        }
    }

    @Data
    public static class StudentLoginRequest {
        @NotBlank(message = "Email is required")
        private String email;

        @NotBlank(message = "Password is required")
        private String password;
    }
}
