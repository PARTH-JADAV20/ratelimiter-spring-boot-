package com.limitless.backend.filter;

import com.limitless.backend.entity.User;
import com.limitless.backend.repository.UserRepository;
import com.limitless.backend.service.RateLimiterService;
import com.limitless.backend.service.AnalyticsService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class RateLimitFilter extends OncePerRequestFilter {

    private final UserRepository userRepository;
    private final RateLimiterService rateLimiterService;
    private final AnalyticsService analyticsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        long startTime = System.currentTimeMillis();
        String path = request.getRequestURI();
        
        // Handle preflight (CORS)
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            filterChain.doFilter(request, response);
            return;
        }
        
        // Skip auth and management/dashboard endpoints (these use JWT instead of API Key)
        if (path.startsWith("/auth") || 
            path.startsWith("/api/v1/rules") || 
            path.startsWith("/api/v1/analytics")) {
            filterChain.doFilter(request, response);
            return;
        }

        String apiKey = request.getHeader("X-API-KEY");
        if (apiKey == null || apiKey.isEmpty()) {
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.getWriter().write("Missing API Key");
            return;
        }

        Optional<User> userOpt = userRepository.findByApiKey(apiKey);
        if (userOpt.isEmpty()) {
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.getWriter().write("Invalid API Key");
            return;
        }

        User user = userOpt.get();
        boolean allowed = rateLimiterService.isAllowed(user, path);

        // Map to log with better IP detection and dynamic latency
        String clientIp = getClientIp(request);
        long latency = System.currentTimeMillis() - startTime;
        
        analyticsService.logRequest(user, path, request.getMethod(), allowed ? 200 : 429, clientIp, latency);

        if (!allowed) {
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.getWriter().write("Rate limit exceeded");
            return;
        }

        filterChain.doFilter(request, response);
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader != null && !xfHeader.isEmpty()) {
            return xfHeader.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
