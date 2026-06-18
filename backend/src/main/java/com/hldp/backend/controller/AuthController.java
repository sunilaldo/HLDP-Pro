package com.hldp.backend.controller;

import com.hldp.backend.dto.JwtResponse;
import com.hldp.backend.dto.LoginRequest;
import com.hldp.backend.dto.MessageResponse;
import com.hldp.backend.dto.SignupRequest;
import com.hldp.backend.entity.Role;
import com.hldp.backend.entity.User;
import com.hldp.backend.repository.UserRepository;
import com.hldp.backend.security.JwtUtils;
import com.hldp.backend.security.UserDetailsImpl;
import com.hldp.backend.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    EmailService emailService;

    private static final java.util.Map<String, String> otpStorage = new java.util.concurrent.ConcurrentHashMap<>();

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        return ResponseEntity.ok(new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getName(),
                userDetails.getPhone(),
                roles));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Email is already in use!"));
        }

        User user = new User();
        user.setName(signUpRequest.getName());
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(encoder.encode(signUpRequest.getPassword()));
        user.setPhone(signUpRequest.getPhone());

        if (signUpRequest.getRole() != null) {
            user.setRole(signUpRequest.getRole());
        } else {
            user.setRole(Role.USER);
        }

        userRepository.save(user);

        // Send welcome email after successful registration
        emailService.sendWelcomeEmail(user.getEmail(), user.getName());

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody LoginRequest forgotPasswordRequest) {
        String email = forgotPasswordRequest.getEmail();
        
        userRepository.findByEmail(email).ifPresent(user -> {
            // Generate a mock reset link containing the email to identify the user
            String token = "mock-token-" + java.util.Base64.getEncoder().encodeToString(email.getBytes()) + "-" + System.currentTimeMillis();
            String resetLink = "http://localhost:3000/reset-password?token=" + token;
            
            // Send HTML forgot password email
            emailService.sendForgotPasswordEmail(user.getEmail(), user.getName(), resetLink);
        });

        // Always return success to prevent email enumeration
        return ResponseEntity.ok(new MessageResponse("If an account exists for " + email + ", a password reset link has been sent."));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody java.util.Map<String, String> request) {
        String token = request.get("token");
        String newPassword = request.get("newPassword");

        if (token == null || !token.startsWith("mock-token-")) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid or expired token!"));
        }

        try {
            // Extract email from the mock token
            String[] parts = token.split("-");
            if (parts.length < 3) throw new Exception("Invalid token format");
            
            String encodedEmail = parts[2];
            String email = new String(java.util.Base64.getDecoder().decode(encodedEmail));

            return userRepository.findByEmail(email).map(user -> {
                user.setPassword(encoder.encode(newPassword));
                userRepository.save(user);
                return ResponseEntity.ok(new MessageResponse("Password has been reset successfully for " + email + "."));
            }).orElse(ResponseEntity.badRequest().body(new MessageResponse("Error: User not found for " + email + "!")));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Could not process reset token!"));
        }
    }

    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody java.util.Map<String, String> request) {
        String email = request.get("email");
        if (email == null || email.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is required!"));
        }

        // Generate 6-digit OTP
        String otp = String.format("%06d", new java.util.Random().nextInt(999999));
        System.out.println("Generated OTP for " + email + ": " + otp);
        otpStorage.put(email, otp);

        // Send OTP via email
        System.out.println("Attempting to send OTP email to " + email);
        emailService.sendOtpEmail(email, otp);

        return ResponseEntity.ok(new MessageResponse("OTP sent successfully to " + email));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody java.util.Map<String, String> request) {
        String email = request.get("email");
        String otp = request.get("otp");

        if (email == null || otp == null) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email and OTP are required!"));
        }

        String storedOtp = otpStorage.get(email);
        System.out.println("Verifying OTP for " + email + ". Provided: " + otp + ", Stored: " + storedOtp);
        if (storedOtp != null && storedOtp.equals(otp)) {
            System.out.println("OTP verification successful for " + email);
            otpStorage.remove(email); // Remove after use
            return ResponseEntity.ok(new MessageResponse("Email verified successfully!"));
        } else {
            System.out.println("OTP verification failed for " + email);
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid or expired OTP!"));
        }
    }
}
