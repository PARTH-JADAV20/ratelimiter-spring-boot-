package com.limitless.backend.controller;

import com.limitless.backend.entity.RequestLog;
import com.limitless.backend.entity.User;
import com.limitless.backend.repository.RequestLogRepository;
import com.limitless.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final RequestLogRepository logRepository;
    private final UserRepository userRepository;

    @GetMapping("/logs")
    public ResponseEntity<List<RequestLog>> getLogs(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(logRepository.findByUserOrderByTimestampDesc(user));
    }

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        List<RequestLog> userLogs = logRepository.findByUserOrderByTimestampDesc(user);
        
        java.time.LocalDateTime now = java.time.LocalDateTime.now();
        java.time.LocalDateTime last24h = now.minusHours(24);
        java.time.LocalDateTime prev24h = now.minusHours(48);

        // Stats for last 24h (Current Period)
        long currentTotal = logRepository.countByUserAndTimestampBetween(user, last24h, now);
        long currentBlocked = logRepository.countByUserAndStatusAndTimestampBetween(user, 429, last24h, now);
        
        // Stats for 24-48h ago (Previous Period)
        long previousTotal = logRepository.countByUserAndTimestampBetween(user, prev24h, last24h);
        long previousBlocked = logRepository.countByUserAndStatusAndTimestampBetween(user, 429, prev24h, last24h);

        // Lifetime stats
        long totalRequests = userLogs.size();
        long blockedRequests = userLogs.stream().filter(l -> l.getStatus() == 429).count();
        double successRate = totalRequests == 0 ? 100.0 : ((double)(totalRequests - blockedRequests) / totalRequests) * 100.0;

        // Calculate Trends (Day over Day)
        String totalTrend = calculateTrend(currentTotal, previousTotal);
        String blockedTrend = calculateTrend(currentBlocked, previousBlocked);
        
        // Success Rate Trend
        double currentSuccessRate = currentTotal == 0 ? 100.0 : ((double)(currentTotal - currentBlocked) / currentTotal) * 100.0;
        double previousSuccessRate = previousTotal == 0 ? 100.0 : ((double)(previousTotal - previousBlocked) / previousTotal) * 100.0;
        String successTrend = calculateTrend((long)(currentSuccessRate * 100), (long)(previousSuccessRate * 100));

        // Real Average Latency
        double currentAvgLatency = userLogs.stream()
                .filter(l -> l.getTimestamp().isAfter(last24h))
                .filter(l -> l.getLatencyMs() != null)
                .mapToLong(RequestLog::getLatencyMs)
                .average().orElse(0.0);
        
        double previousAvgLatency = userLogs.stream()
                .filter(l -> l.getTimestamp().isAfter(prev24h) && l.getTimestamp().isBefore(last24h))
                .filter(l -> l.getLatencyMs() != null)
                .mapToLong(RequestLog::getLatencyMs)
                .average().orElse(0.0);
        
        String latencyTrend = calculateTrend((long)(currentAvgLatency * 100), (long)(previousAvgLatency * 100));

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalRequests", totalRequests);
        summary.put("blockedRequests", blockedRequests);
        summary.put("successRate", String.format("%.1f%%", successRate));
        summary.put("currentTotal", currentTotal);
        summary.put("currentBlocked", currentBlocked);
        summary.put("totalTrend", totalTrend);
        summary.put("blockedTrend", blockedTrend);
        summary.put("successTrend", successTrend);
        summary.put("avgLatency", currentAvgLatency < 1 && currentAvgLatency > 0 
                ? String.format("%.2fms", currentAvgLatency) 
                : String.format("%.0fms", currentAvgLatency));
        summary.put("latencyTrend", latencyTrend);
        
        // Group by endpoint
        Map<String, Long> endpointCounts = userLogs.stream()
                .collect(Collectors.groupingBy(RequestLog::getEndpoint, Collectors.counting()));
        
        List<Map<String, Object>> topEndpoints = endpointCounts.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(5)
                .map(e -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("endpoint", e.getKey());
                    map.put("count", e.getValue());
                    return map;
                })
                .collect(Collectors.toList());
        summary.put("topEndpoints", topEndpoints);

        // Group by hour for chart (last 24h simplified)
        java.time.format.DateTimeFormatter formatter = java.time.format.DateTimeFormatter.ofPattern("HH:00");
        Map<String, Long> hourlyCounts = userLogs.stream()
                .collect(Collectors.groupingBy(l -> l.getTimestamp().atZone(java.time.ZoneId.systemDefault()).format(formatter), 
                        Collectors.counting()));
        
        List<Map<String, Object>> timeSeries = hourlyCounts.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(e -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("time", e.getKey());
                    map.put("requests", e.getValue());
                    return map;
                })
                .collect(Collectors.toList());
        summary.put("timeSeries", timeSeries);

        return ResponseEntity.ok(summary);
    }

    private String calculateTrend(long current, long previous) {
        if (previous == 0) {
            return current > 0 ? "+" + current + " new" : "0%";
        }
        double change = ((double) (current - previous) / previous) * 100;
        return String.format("%s%.1f%%", change >= 0 ? "+" : "", change);
    }
}
