package com.bvicam.placement.service;

import com.bvicam.placement.dto.AnalyticsDTO;
import com.bvicam.placement.entity.Student;
import com.bvicam.placement.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {

    @Autowired
    private StudentRepository studentRepository;

    public AnalyticsDTO.PlacementStats getPlacementStats(
            String branch, String academicYear, String department) {

        long total = studentRepository.findWithFilters(branch, academicYear, department, null, null).size();
        long placed = studentRepository.findWithFilters(branch, academicYear, department, null,
                Student.PlacementStatus.PLACED).size();
        long unplaced = total - placed;
        double rate = total > 0 ? (placed * 100.0 / total) : 0;

        AnalyticsDTO.PlacementStats stats = new AnalyticsDTO.PlacementStats();
        stats.setTotalStudents(total);
        stats.setPlaced(placed);
        stats.setUnplaced(unplaced);
        stats.setPlacementRate(Math.round(rate * 10.0) / 10.0);
        return stats;
    }
}
