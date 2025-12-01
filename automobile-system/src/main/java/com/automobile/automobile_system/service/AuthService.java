package com.automobile.automobile_system.service;

import com.automobile.automobile_system.dto.AuthResponse;
import com.automobile.automobile_system.dto.LoginRequest;
import com.automobile.automobile_system.dto.RegisterRequest;
import com.automobile.automobile_system.entity.User;
import com.automobile.automobile_system.exception.ResourceNotFoundException;
import com.automobile.automobile_system.exception.UnauthorizedException;
import com.automobile.automobile_system.repository.UserRepository;
import com.automobile.automobile_system.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    public AuthResponse register(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setName(registerRequest.getName());
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(User.Role.USER);

        User savedUser = userRepository.save(user);

        String token = jwtTokenProvider.generateToken(
            savedUser.getEmail(),
            savedUser.getRole().name(),
            savedUser.getName(),
            savedUser.getId()
        );

        return new AuthResponse(token, savedUser.getEmail(), savedUser.getRole().name(), 
                               savedUser.getName(), savedUser.getId());
    }

    public AuthResponse login(LoginRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail())
            .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + loginRequest.getEmail()));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new UnauthorizedException("Invalid email or password");
        }

        String token = jwtTokenProvider.generateToken(
            user.getEmail(),
            user.getRole().name(),
            user.getName(),
            user.getId()
        );

        return new AuthResponse(token, user.getEmail(), user.getRole().name(), 
                               user.getName(), user.getId());
    }
}

