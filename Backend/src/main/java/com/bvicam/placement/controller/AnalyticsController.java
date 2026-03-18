package com.bvicam.placement.controller;

import com.bvicam.placement.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    // PUBLIC/ADMIN - GET /api/analytics/public
    @GetMapping("/public")
    public ResponseEntity<?> getPublicStats(
            @RequestParam(required = false) String branch,
            @RequestParam(required = false) String academicYear,
            @RequestParam(required = false) String department) {
        return ResponseEntity.ok(analyticsService.getPlacementStats(branch, academicYear, department));
    }
}
