package com.bvicam.placement.repository;

import com.bvicam.placement.entity.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findAllByOrderByReceivedAtDesc();
    List<Inquiry> findByStatus(Inquiry.InquiryStatus status);
    List<Inquiry> findByPriority(Inquiry.Priority priority);
}
