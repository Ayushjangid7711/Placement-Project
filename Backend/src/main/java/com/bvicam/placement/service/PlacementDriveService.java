package com.bvicam.placement.service;

import com.bvicam.placement.dto.DriveDTO;
import com.bvicam.placement.entity.*;
import com.bvicam.placement.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PlacementDriveService {

    @Autowired
    private PlacementDriveRepository driveRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    // Create drive (Admin/Company)
    @Transactional
    public DriveDTO.Response createDrive(DriveDTO.CreateRequest request) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        PlacementDrive drive = PlacementDrive.builder()
                .company(company)
                .position(request.getPosition())
                .driveDate(request.getDriveDate())
                .minCgpa(request.getMinCgpa())
                .eligibleBranches(request.getEligibleBranches())
                .description(request.getDescription())
                .status(PlacementDrive.DriveStatus.UPCOMING)
                .build();

        return DriveDTO.Response.fromEntity(driveRepository.save(drive));
    }

    // Get all upcoming drives
    public List<DriveDTO.Response> getUpcomingDrives() {
        return driveRepository.findByStatusOrderByDriveDateAsc(PlacementDrive.DriveStatus.UPCOMING)
                .stream().map(DriveDTO.Response::fromEntity).collect(Collectors.toList());
    }

    // Get all drives
    public List<DriveDTO.Response> getAllDrives() {
        return driveRepository.findAll().stream()
                .map(DriveDTO.Response::fromEntity).collect(Collectors.toList());
    }

    // Student: apply to drive
    @Transactional
    public String applyToDrive(Long userId, Long driveId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (applicationRepository.existsByStudentIdAndDriveId(student.getId(), driveId)) {
            throw new RuntimeException("Already applied to this drive");
        }

        PlacementDrive drive = driveRepository.findById(driveId)
                .orElseThrow(() -> new RuntimeException("Drive not found"));

        Application application = Application.builder()
                .student(student)
                .drive(drive)
                .status(Application.ApplicationStatus.APPLIED)
                .build();

        applicationRepository.save(application);
        return "Applied successfully";
    }

    // Get applications by student
    public List<Application> getStudentApplications(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return applicationRepository.findByStudentId(student.getId());
    }

    // Admin: Update application status
    @Transactional
    public Application updateApplicationStatus(Long applicationId, Application.ApplicationStatus status) {
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        app.setStatus(status);
        return applicationRepository.save(app);
    }
}
