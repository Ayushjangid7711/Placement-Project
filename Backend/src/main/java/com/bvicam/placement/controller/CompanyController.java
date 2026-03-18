package com.bvicam.placement.controller;

import com.bvicam.placement.dto.CompanyDTO;
import com.bvicam.placement.service.CompanyService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    @Autowired
    private CompanyService companyService;

    // PUBLIC - POST /api/companies/register
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody CompanyDTO.RegisterRequest request) {
        try {
            return ResponseEntity.ok(companyService.registerCompany(request));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // ADMIN - GET /api/companies
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllCompanies() {
        return ResponseEntity.ok(companyService.getAllCompanies());
    }

    // ADMIN - GET /api/companies/pending
    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getPending() {
        return ResponseEntity.ok(companyService.getPendingCompanies());
    }

    // ADMIN - PUT /api/companies/{id}/approve
    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return ResponseEntity.ok(companyService.approveCompany(id));
    }

    // ADMIN - PUT /api/companies/{id}/reject
    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        return ResponseEntity.ok(companyService.rejectCompany(id));
    }

    // COMPANY - GET /api/companies/profile/{userId}
    @GetMapping("/profile/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','COMPANY')")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(companyService.getCompanyByUserId(userId));
    }
}
