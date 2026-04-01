package com.limitless.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "rate_limit_rules")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RateLimitRule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private Integer limitCount;

    @Column(nullable = false)
    private Integer timeWindow; // In seconds (e.g., 60 for 1 minute)

    @Column(nullable = false)
    private String name; // e.g., "Default Rule", "Premium Rule"
    
    @Builder.Default
    @Column(columnDefinition = "boolean default true")
    private boolean enabled = true;
}
