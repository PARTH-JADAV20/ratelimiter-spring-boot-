package com.limitless.backend.service;

import com.limitless.backend.entity.RateLimitRule;
import com.limitless.backend.entity.User;
import com.limitless.backend.repository.RateLimitRuleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class RateLimiterService {

    private final RedisTemplate<String, Object> redisTemplate;
    private final RateLimitRuleRepository ruleRepository;

    /**
     * Checks if the request is allowed based on the user's rate limit rules.
     * Uses a Fixed Window algorithm with Redis.
     */
    public boolean isAllowed(User user, String endpoint) {
        List<RateLimitRule> rules = ruleRepository.findByUserIdAndEnabledTrue(user.getId());
        
        // If no rules are defined, allow everything (or deny by default depending on policy)
        if (rules.isEmpty()) {
            return true;
        }

        for (RateLimitRule rule : rules) {
            String redisKey = String.format("ratelimit:%d:%s:%d", user.getId(), rule.getName(), System.currentTimeMillis() / (rule.getTimeWindow() * 1000L));
            
            Long count = redisTemplate.opsForValue().increment(redisKey);
            
            if (count != null && count == 1) {
                redisTemplate.expire(redisKey, rule.getTimeWindow(), TimeUnit.SECONDS);
            }
            
            if (count != null && count > rule.getLimitCount()) {
                return false;
            }
        }

        return true;
    }
}
