package com.bvicam.placement.repository;

import com.bvicam.placement.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEnrollmentNo(String enrollmentNo);
    Optional<Student> findByUserId(Long userId);
    Optional<Student> findByEmail(String email);

    List<Student> findByBranch(String branch);
    List<Student> findByAcademicYear(String academicYear);
    List<Student> findByPlacementStatus(Student.PlacementStatus status);

    @Query("SELECT s FROM Student s WHERE " +
           "(:branch IS NULL OR s.branch = :branch) AND " +
           "(:academicYear IS NULL OR s.academicYear = :academicYear) AND " +
           "(:department IS NULL OR s.department = :department) AND " +
           "(:minCgpa IS NULL OR s.cgpa >= :minCgpa) AND " +
           "(:placementStatus IS NULL OR s.placementStatus = :placementStatus)")
    List<Student> findWithFilters(
        @Param("branch") String branch,
        @Param("academicYear") String academicYear,
        @Param("department") String department,
        @Param("minCgpa") Double minCgpa,
        @Param("placementStatus") Student.PlacementStatus placementStatus
    );

    long countByPlacementStatus(Student.PlacementStatus status);
}
