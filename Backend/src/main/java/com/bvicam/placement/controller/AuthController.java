package com.bvicam.placement.controller;

import com.bvicam.placement.dto.AuthDTO;
import com.bvicam.placement.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    // POST /api/auth/admin/login
    @PostMapping("/admin/login")
    public ResponseEntity<?> adminLogin(@Valid @RequestBody AuthDTO.LoginRequest request) {
        try {
            return ResponseEntity.ok(authService.adminLogin(request));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(new ErrorResponse("Invalid Administrative Credentials"));
        }
    }

    // POST /api/auth/student/login
    @PostMapping("/student/login")
    public ResponseEntity<?> studentLogin(@Valid @RequestBody AuthDTO.StudentLoginRequest request) {
        try {
            return ResponseEntity.ok(authService.studentLogin(request));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(new ErrorResponse("Invalid student credentials"));
        }
    }

    // POST /api/auth/company/login
    @PostMapping("/company/login")
    public ResponseEntity<?> companyLogin(@Valid @RequestBody AuthDTO.LoginRequest request) {
        try {
            return ResponseEntity.ok(authService.companyLogin(request));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(new ErrorResponse("Invalid company credentials"));
        }
    }

    record ErrorResponse(String error) {}
}
