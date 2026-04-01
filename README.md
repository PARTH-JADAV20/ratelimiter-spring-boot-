# 🛡️ Limitless: API Rate Limiter & Analytics

A high-performance, full-stack API Rate Limiting and Analytics platform. This project serves as my **first comprehensive dive into Spring Boot**, demonstrating robust backend architecture, security, and real-time data processing.

---

## 🚀 Overview

**Limitless** allows developers to protect their APIs by defining custom rate limiting rules and monitoring traffic in real-time. It uses a **Fixed Window Algorithm** backed by **Redis** for sub-millisecond latency in rate limit checks.

### 🎥 Key Highlights
- **Distributed Rate Limiting**: Powered by Redis to ensure consistency across multiple service instances.
- **Stateless Security**: JWT-based authentication for the dashboard and API key validation for external traffic.
- **Dynamic Policy Management**: Create, update, and toggle rate limiting rules on-the-fly without restarting the backend.
- **Live Analytics**: Visual representation of API traffic, showing successful vs. blocked requests.

---

## 🛠️ Technology Stack

### Backend (Spring Boot)
- **Core**: Java 17, Spring Boot 3.2.4
- **Security**: Spring Security & JJWT (Json Web Token)
- **Data**: Spring Data JPA (MySQL)
- **Caching**: Spring Data Redis (Rate Limit counters)
- **Utilities**: Lombok, Spring Validation

### Frontend (Next.js)
- **Framework**: Next.js 15+ (App Router), React 19
- **Styling**: Tailwind CSS 4, Framer Motion (Animations)
- **Charts**: Recharts
- **Icons/UI**: Lucide React, Sonner (Toasts), clsx

---

## 📊 System Architecture & Data Flow

### 🌊 User Flow
```mermaid
graph TD
    A[User Signup/Login] -->|JWT Auth| B[Dashboard]
    B --> C[Define Rate Limit Rule]
    C --> D[Generate API Key]
    D --> E[Integrate with External App]
    E -->|Request with X-API-KEY| F[Security Filter]
    F -->|Check Redis| G{Allowed?}
    G -->|Yes| H[Return Success]
    G -->|No| I[Return 429 Too Many Requests]
    H & I --> J[Log Analytics]
    J -->|Real-time Update| B
    
    style A fill:#f9f,stroke:#333,stroke-width:2px,fill-opacity:0.5
    style B fill:#bbf,stroke:#333,stroke-width:2px,fill-opacity:0.5
    style C fill:#bbf,stroke:#333,stroke-width:2px,fill-opacity:0.5
    style D fill:#bbf,stroke:#333,stroke-width:2px,fill-opacity:0.5
    style F fill:#dfd,stroke:#333,stroke-width:2px,fill-opacity:0.5
    style G fill:#fdd,stroke:#333,stroke-width:2px,fill-opacity:0.5
```

### 🗄️ Database Schema & Relationships
```mermaid
graph LR
    subgraph USER ["👤 User (Primary Entity)"]
        U1[id PK]
        U2[username]
        U3[password]
        U4[email]
    end
    
    subgraph API_KEY ["🔑 API Keys"]
        K1[id PK]
        K2[key_hash]
        K3[name]
        K4[active]
        K5[created_at]
    end
    
    subgraph RULE ["📏 Rate Limit Rules"]
        R1[id PK]
        R2[limit_count]
        R3[time_window_seconds]
        R4[enabled]
    end
    
    subgraph LOGS ["📊 Analytics Logs"]
        L1[id PK]
        L2[endpoint]
        L3[status_code]
        L4[timestamp]
    end

    USER ---|1:N| API_KEY
    USER ---|1:N| RULE
    USER ---|1:N| LOGS

    style USER fill:#e1f5feaa,stroke:#01579b,stroke-width:2px
    style API_KEY fill:#fff3e0aa,stroke:#e65100,stroke-width:2px
    style RULE fill:#f1f8e9aa,stroke:#33691e,stroke-width:2px
    style LOGS fill:#fce4ecaa,stroke:#880e4f,stroke-width:2px
```

---

## 🧠 What I Learned (First Spring Boot Project)

This project was a significant milestone in my journey as a developer. Here are the core concepts I mastered:

1.  **Spring Security & JWT**:
    *   Implemented a custom `OncePerRequestFilter` (`JwtAuthenticationFilter`) for stateless authentication.
    *   Configured the `SecurityFilterChain` to handle public vs. private routes.
    *   Used `BCryptPasswordEncoder` for secure credential storage.

2.  **Redis for Rate Limiting**:
    *   Learned how to use `RedisTemplate` to perform atomic operations (`increment`).
    *   Implemented the **Fixed Window Algorithm** by using time-bucketed keys with TTL (Time To Live).
    *   Understood how to handle distributed state that isn't suitable for a traditional RDBMS.

3.  **JPA & Relational Mapping**:
    *   Managed `@OneToMany` relationships between Users and their secondary resources (Keys, Rules).
    *   Used Spring Data Repositories for boilerplate-free CRUD.

4.  **Backend-to-Frontend Integration**:
    *   Solved CORS issues using `CorsConfigurationSource`.
    *   Structured DTOs (Data Transfer Objects) to minimize payload size and hide sensitive entity data.

5.  **Global Exception Handling**:
    *   Created a `@ControllerAdvice` to provide consistent, user-friendly error responses across the entire API.

---

## ⚙️ Setup & Installation

### Prerequisites
- Java 17+
- MySQL 8.0+
- Redis Server
- Node.js 18+

### Backend Setup
1. Update `application.properties` with your MySQL and Redis credentials.
2. Run `./mvnw spring-boot:run`.

### Frontend Setup
1. Create a `.env.local` file with `NEXT_PUBLIC_API_URL=http://localhost:8080`.
2. Run `npm install` and then `npm run dev`.

---

## 👨‍💻 Author
**Parth**
*Enthusiastic developer building scalable systems with Spring Boot and Modern Web Tech.*
