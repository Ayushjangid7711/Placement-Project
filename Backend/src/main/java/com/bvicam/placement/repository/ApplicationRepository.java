package com.bvicam.placement.repository;

import com.bvicam.placement.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentId(Long studentId);
    List<Application> findByDriveId(Long driveId);
    Optional<Application> findByStudentIdAndDriveId(Long studentId, Long driveId);
    long countByStudentId(Long studentId);
    boolean existsByStudentIdAndDriveId(Long studentId, Long driveId);
}
