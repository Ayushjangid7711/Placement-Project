package com.bvicam.placement.repository;

import com.bvicam.placement.entity.PlacementDrive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PlacementDriveRepository extends JpaRepository<PlacementDrive, Long> {
    List<PlacementDrive> findByCompanyId(Long companyId);
    List<PlacementDrive> findByStatus(PlacementDrive.DriveStatus status);
    List<PlacementDrive> findByStatusOrderByDriveDateAsc(PlacementDrive.DriveStatus status);
}
