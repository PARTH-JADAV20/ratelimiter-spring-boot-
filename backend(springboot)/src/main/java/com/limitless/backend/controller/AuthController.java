package com.limitless.backend.controller;

import com.limitless.backend.dto.AuthResponse;
import com.limitless.backend.dto.LoginRequest;
import com.limitless.backend.dto.RegisterRequest;
import com.limitless.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // For frontend sync
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PutMapping("/regenerate-key")
    public ResponseEntity<String> regenerateKey(org.springframework.security.core.Authentication authentication) {
        String newKey = authService.regenerateApiKey(authentication.getName());
        return ResponseEntity.ok(newKey);
    }
}
