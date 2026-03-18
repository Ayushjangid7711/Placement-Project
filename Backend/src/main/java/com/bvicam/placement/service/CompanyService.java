package com.bvicam.placement.service;

import com.bvicam.placement.dto.CompanyDTO;
import com.bvicam.placement.entity.Company;
import com.bvicam.placement.entity.User;
import com.bvicam.placement.repository.CompanyRepository;
import com.bvicam.placement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompanyService {

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Register new company
    @Transactional
    public CompanyDTO.Response registerCompany(CompanyDTO.RegisterRequest request) {
        if (companyRepository.existsByHrEmail(request.getHrEmail())) {
            throw new RuntimeException("Company with this email already exists");
        }

        // Create user account
        User user = User.builder()
                .username(request.getHrEmail())
                .email(request.getHrEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(User.Role.COMPANY)
                .isActive(false) // activate on approval
                .build();
        userRepository.save(user);

        // Create company profile
        Company company = Company.builder()
                .user(user)
                .companyName(request.getCompanyName())
                .industry(request.getIndustry())
                .website(request.getWebsite())
                .hrName(request.getHrName())
                .hrEmail(request.getHrEmail())
                .hrPhone(request.getHrPhone())
                .status(Company.VerificationStatus.PENDING)
                .build();
        company = companyRepository.save(company);

        return CompanyDTO.Response.fromEntity(company);
    }

    // Admin: Get all companies
    public List<CompanyDTO.Response> getAllCompanies() {
        return companyRepository.findAll().stream()
                .map(CompanyDTO.Response::fromEntity)
                .collect(Collectors.toList());
    }

    // Admin: Get pending companies
    public List<CompanyDTO.Response> getPendingCompanies() {
        return companyRepository.findByStatus(Company.VerificationStatus.PENDING).stream()
                .map(CompanyDTO.Response::fromEntity)
                .collect(Collectors.toList());
    }

    // Admin: Approve company
    @Transactional
    public CompanyDTO.Response approveCompany(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        company.setStatus(Company.VerificationStatus.APPROVED);
        company.setApprovedAt(LocalDateTime.now());

        // Activate user account
        User user = company.getUser();
        user.setActive(true);
        userRepository.save(user);

        return CompanyDTO.Response.fromEntity(companyRepository.save(company));
    }

    // Admin: Reject company
    @Transactional
    public CompanyDTO.Response rejectCompany(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        company.setStatus(Company.VerificationStatus.REJECTED);
        return CompanyDTO.Response.fromEntity(companyRepository.save(company));
    }

    // Get company by user ID
    public CompanyDTO.Response getCompanyByUserId(Long userId) {
        Company company = companyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Company profile not found"));
        return CompanyDTO.Response.fromEntity(company);
    }
}
