package com.bvicam.placement.repository;

import com.bvicam.placement.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    Optional<Company> findByUserId(Long userId);
    Optional<Company> findByHrEmail(String hrEmail);
    List<Company> findByStatus(Company.VerificationStatus status);
    boolean existsByHrEmail(String hrEmail);
}
