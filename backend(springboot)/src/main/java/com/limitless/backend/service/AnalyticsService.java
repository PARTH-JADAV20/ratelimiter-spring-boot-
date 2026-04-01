package com.limitless.backend.service;

import com.limitless.backend.entity.RequestLog;
import com.limitless.backend.entity.User;
import com.limitless.backend.repository.RequestLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final RequestLogRepository logRepository;

    @Async // Log asynchronously to avoid blocking the request
    public void logRequest(User user, String endpoint, String method, Integer status, String ipAddress, Long latencyMs) {
        RequestLog log = RequestLog.builder()
                .user(user)
                .endpoint(endpoint)
                .method(method)
                .status(status)
                .timestamp(LocalDateTime.now())
                .ipAddress(ipAddress)
                .latencyMs(latencyMs)
                .build();
        
        logRepository.save(log);
    }
}
