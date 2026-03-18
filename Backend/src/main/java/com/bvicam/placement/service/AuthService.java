package com.bvicam.placement.service;

import com.bvicam.placement.dto.AuthDTO;
import com.bvicam.placement.entity.Student;
import com.bvicam.placement.entity.User;
import com.bvicam.placement.repository.StudentRepository;
import com.bvicam.placement.repository.UserRepository;
import com.bvicam.placement.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // Admin login
    public AuthDTO.LoginResponse adminLogin(AuthDTO.LoginRequest request) {
        authenticate(request.getUsername(), request.getPassword());
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() != User.Role.ADMIN) {
            throw new BadCredentialsException("Invalid Administrative Credentials");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
        String token = jwtUtil.generateToken(userDetails, user.getRole().name(), user.getId());
        return new AuthDTO.LoginResponse(token, user.getRole().name(), user.getUsername(), user.getId());
    }

    // Student login (by email)
    public AuthDTO.LoginResponse studentLogin(AuthDTO.StudentLoginRequest request) {
        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid student credentials"));

        authenticate(student.getUser().getUsername(), request.getPassword());

        UserDetails userDetails = userDetailsService.loadUserByUsername(student.getUser().getUsername());
        String token = jwtUtil.generateToken(userDetails, "STUDENT", student.getUser().getId());
        return new AuthDTO.LoginResponse(token, "STUDENT", student.getUser().getUsername(), student.getUser().getId());
    }

    // Company login
    public AuthDTO.LoginResponse companyLogin(AuthDTO.LoginRequest request) {
        authenticate(request.getUsername(), request.getPassword());
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() != User.Role.COMPANY) {
            throw new BadCredentialsException("Invalid company credentials");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
        String token = jwtUtil.generateToken(userDetails, user.getRole().name(), user.getId());
        return new AuthDTO.LoginResponse(token, user.getRole().name(), user.getUsername(), user.getId());
    }

    private void authenticate(String username, String password) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password));
        } catch (BadCredentialsException e) {
            throw new BadCredentialsException("Invalid credentials");
        }
    }
}
