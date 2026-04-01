package com.limitless.backend.repository;

import com.limitless.backend.entity.RequestLog;
import com.limitless.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface RequestLogRepository extends JpaRepository<RequestLog, Long> {
    List<RequestLog> findByUserOrderByTimestampDesc(User user);
    List<RequestLog> findByTimestampAfter(LocalDateTime timestamp);
    
    long countByUserAndTimestampBetween(User user, LocalDateTime start, LocalDateTime end);
    long countByUserAndStatusAndTimestampBetween(User user, int status, LocalDateTime start, LocalDateTime end);
}
