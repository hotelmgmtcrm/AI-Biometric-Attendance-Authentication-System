# BioTrack.ai - Institutional AI Biometric System

BioTrack.ai is a next-generation, multimodal SaaS attendance and authentication system designed for high-security institutional environments (Schools, Offices, Factories, and Coaching Centers). By unifying **Face Recognition**, **Neural Voice Verification**, and **Anti-Spoofing Liveness Detection**, BioTrack delivers a zero-trust attendance experience.

---

## 🏛️ System Architecture

```mermaid
graph TD
    User((User/Terminal)) -->|Capture| NextJS[Dashboard / Terminal UI]
    NextJS -->|REST API| SpringBoot[Java Spring Boot Backend]
    SpringBoot -->|Face/Voice Frame| FastApi[Python AI Engine]
    FastApi -->|Neural Embedding| SpringBoot
    SpringBoot -->|Query Cache| Redis[(Redis Cache)]
    SpringBoot -->|Persistent Store| Postgres[(PostgreSQL)]
    FastApi -->|Liveness Check| MediaPipe[MediaPipe AI]
```

---

## 🏗️ Technology Stack

### **Backend (The Brain)**
- **Java 17 / Spring Boot 3.2**: Core business logic and SaaS multi-tenancy.
- **Spring Security + JWT**: Enterprise-grade authentication and RBAC (Role-Based Access Control).
- **PostgreSQL 15**: Scalable relational data storage for attendance records and user metadata.
- **Spring Data Redis**: Sub-50ms caching for biometric profiles during peak traffic.

### **AI Engine (The Muscle)**
- **Python 3.10 / FastAPI**: High-performance asynchronous AI inference engine.
- **face_recognition (Dlib)**: HOG/CNN-based face landmark detection and 128D encoding.
- **SpeechBrain (ECAPA-TDNN)**: Modern neural speaker recognition for 192D voice verification.
- **MediaPipe**: Real-time blink & eye aspect ratio (EAR) analysis for anti-spoofing.

### **Frontend (The Interface)**
- **Next.js 14 / TypeScript**: A premium, dark-mode administrative cockpit.
- **Tailwind CSS**: Custom "Glassmorphic" design system.
- **Recharts**: Advanced data visualization for hourly heatmaps and attendance trends.

---

## 🌟 Premium Features

### **1. Multimodality (Fusion-Check)**
Admins can require **Dual-Factor Biometrics**—both Face and Voice—for high-security zones. Failed attempts are immediately flagged.

### **2. Anti-Spoofing & Liveness**
BioTrack prevents physical fraud. Using **Blink Detection** and **Liveness Analysis**, it blocks photo/video replay attacks at the source.

### **3. Strategic Analytics**
- **Hourly Heatmaps**: Pinpoint peak check-in bottlenecks.
- **Growth Trends**: Visualize weekly and monthly attendance growth across organizations.
- **Suspicious Review Center**: An audit-ready dashboard for reviewing flagged attempts.

---

## 🚀 Deployment Guide

### **Quick Start (Docker)**
1. **Prepare Environments**:
   - `cp backend-java/.env.template backend-java/.env`
   - `cp ai-engine-python/.env.template ai-engine-python/.env`

2. **Launch Infrastructure**:
   ```bash
   docker-compose up -d
   ```

3. **Start Services**:
   - **Backend**: `cd backend-java && mvn spring-boot:run`
   - **AI Engine**: `cd ai-engine-python && uvicorn main:app --port 8000`
   - **Dashboard**: `cd dashboard-frontend && npm run dev`

---

## 🍱 API Endpoints (Swagger & Postman)

### **Interactive Swagger Docs**
Access the live Swagger UI at: `http://localhost:8080/swagger-ui/index.html`

### **Core API Specification**

#### **Authentication**
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/auth/signup` | POST | Organization onboarding & Admin creation. |
| `/api/auth/login` | POST | Returns JWT for administrative or terminal access. |

#### **Biometrics**
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/biometric/face/enroll` | POST | Takes image file + creates 128-D neural vector. |
| `/api/biometric/voice/enroll` | POST | Takes WAV file + creates 192-D speaker vector. |

#### **Attendance**
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/attendance/mark` | POST | Unified multimodal check-in endpoint. |
| `/api/reports/analytics` | GET | Returns trends, heatmaps, and stats. |

---

© 2026 BioTrack.ai - Secure Biometric Intelligence.
# AI-Biometric-Attendance-Authentication-System
