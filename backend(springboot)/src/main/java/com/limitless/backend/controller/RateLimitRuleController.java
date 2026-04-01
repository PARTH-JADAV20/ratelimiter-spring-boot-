package com.limitless.backend.controller;

import com.limitless.backend.entity.RateLimitRule;
import com.limitless.backend.entity.User;
import com.limitless.backend.repository.RateLimitRuleRepository;
import com.limitless.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class RateLimitRuleController {

    private final RateLimitRuleRepository ruleRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<RateLimitRule>> getRules(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(ruleRepository.findByUser(user));
    }

    @PostMapping
    public ResponseEntity<RateLimitRule> createRule(@RequestBody RateLimitRule rule, Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        rule.setUser(user);
        return ResponseEntity.ok(ruleRepository.save(rule));
    }

    @PutMapping("/{id}/toggle")
    public ResponseEntity<RateLimitRule> toggleRule(@PathVariable Long id, Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        RateLimitRule rule = ruleRepository.findById(id).orElseThrow();
        
        if (!rule.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build();
        }

        rule.setEnabled(!rule.isEnabled());
        return ResponseEntity.ok(ruleRepository.save(rule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRule(@PathVariable Long id, Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        RateLimitRule rule = ruleRepository.findById(id).orElseThrow();

        if (!rule.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build();
        }

        ruleRepository.delete(rule);
        return ResponseEntity.noContent().build();
    }
}
