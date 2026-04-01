package com.limitless.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/external")
public class ExternalApiController {

    @GetMapping("/test")
    public ResponseEntity<Map<String, String>> testApi() {
        return ResponseEntity.ok(Map.of(
            "message", "Success! You have accessed a protected resource.",
            "status", "Allowed"
        ));
    }
}
