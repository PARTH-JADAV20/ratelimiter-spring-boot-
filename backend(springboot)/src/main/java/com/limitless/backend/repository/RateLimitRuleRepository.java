package com.limitless.backend.repository;

import com.limitless.backend.entity.RateLimitRule;
import com.limitless.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RateLimitRuleRepository extends JpaRepository<RateLimitRule, Long> {
    List<RateLimitRule> findByUser(User user);
    List<RateLimitRule> findByUserIdAndEnabledTrue(Long userId);
}
