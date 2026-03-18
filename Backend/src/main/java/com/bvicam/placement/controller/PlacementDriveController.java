package com.bvicam.placement.controller;

import com.bvicam.placement.dto.DriveDTO;
import com.bvicam.placement.entity.Application;
import com.bvicam.placement.service.PlacementDriveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/drives")
public class PlacementDriveController {

    @Autowired
    private PlacementDriveService driveService;

    // PUBLIC - GET /api/drives/upcoming
    @GetMapping("/upcoming")
    public ResponseEntity<?> getUpcoming() {
        return ResponseEntity.ok(driveService.getUpcomingDrives());
    }

    // ADMIN - GET /api/drives
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.ok(driveService.getAllDrives());
    }

    // ADMIN/COMPANY - POST /api/drives
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','COMPANY')")
    public ResponseEntity<?> createDrive(@RequestBody DriveDTO.CreateRequest request) {
        return ResponseEntity.ok(driveService.createDrive(request));
    }

    // STUDENT - POST /api/drives/{driveId}/apply/{userId}
    @PostMapping("/{driveId}/apply/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public ResponseEntity<?> apply(
            @PathVariable Long driveId,
            @PathVariable Long userId) {
        try {
            return ResponseEntity.ok(driveService.applyToDrive(userId, driveId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // STUDENT - GET /api/drives/applications/{userId}
    @GetMapping("/applications/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public ResponseEntity<?> getApplications(@PathVariable Long userId) {
        return ResponseEntity.ok(driveService.getStudentApplications(userId));
    }

    // ADMIN - PUT /api/drives/applications/{applicationId}/status
    @PutMapping("/applications/{applicationId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateAppStatus(
            @PathVariable Long applicationId,
            @RequestParam String status) {
        return ResponseEntity.ok(driveService.updateApplicationStatus(
                applicationId, Application.ApplicationStatus.valueOf(status)));
    }
}
