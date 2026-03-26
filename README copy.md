# BioTrack.ai - AI Biometric Attendance Authentication System

BioTrack.ai is a production-ready, enterprise-grade SaaS platform for intelligent attendance management and identity verification. It leverages multimodal biometrics (Face & Voice) and deep learning to provide secure, spoof-proof, and real-time attendance tracking for schools, offices, and large organizations.

---

## 🏗️ Core Architecture

- **Backend (Spring Boot 3.2)**: Orchestrates multi-tenancy, security (JWT), user management, and attendance business logic.
- **AI Engine (Python/FastAPI)**: High-performance microservice for neural embeddings and anti-spoofing (Liveness).
- **Dashboard (Next.js 14)**: Premium dark-mode administrative panel with real-time feeds, heatmaps, and suspicious activity review.
- **Infrastructure (Docker)**: Orchestrates PostgreSQL (Persistence) and Redis (Lookup Cache).

---

## 🌟 Key Features

- **Multimodal Biometrics**: Face (128D) & Voice (192D) neural fingerprints.
- **Anti-Spoofing & Liveness**: Integrated MediaPipe blink detection to prevent photo/video replay attacks.
- **Multitenancy**: Data isolation for multiple organizations (SaaS ready).
- **Advanced Analytics**: Peak check-in hours heatmap and monthly attendance volume trends.
- **Security Review**: Dedicated "Suspicious Activity" center for reviewing flagged attempts.
- **Scalable Performance**: Sub-50ms biometric lookups via Redis caching.

---

## 🚀 Quick Setup (Docker)

1. **Clone & Prerequisites**:
   Ensure you have `Docker`, `Java 17`, and `Python 3.10+` installed.

2. **Environment Configuration**:
   - Copy `backend-java/.env.template` to `backend-java/.env`
   - Copy `ai-engine-python/.env.template` to `ai-engine-python/.env`

3. **Spin up Infrastructure**:

   ```bash
   docker-compose up -d
   ```

4. **Start the AI Engine (Python)**:

   ```bash
   cd ai-engine-python
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

5. **Start the Backend (Java)**:

   ```bash
   cd backend-java
   mvn spring-boot:run
   ```

6. **Start the Dashboard (Next.js)**:

   ```bash
   cd dashboard-frontend
   npm install
   npm run dev
   ```

7. **Access Services**:
   - Dashboard: `http://localhost:3000`
   - API Status: `http://localhost:8080/api/health`
   - AI Engine Docs: `http://localhost:8000/docs`

---

## 🍱 API Overview

- `POST /api/auth/signup`: Create an organization and admin account.
- `POST /api/biometric/face/enroll`: Enroll user's face biometric.
- `POST /api/biometric/voice/enroll`: Enroll user's voice signature (Phase 2).
- `POST /api/attendance/mark`: Face-scan check-in terminal endpoint.
- `GET /api/reports/analytics`: Hourly heatmap and trends (Org Admin only).

---

## 📜 Development Status

| Module      | Status      | Technology                    |
| :---------- | :---------- | :---------------------------- |
| Core Auth   | ✅ Complete | Spring Security + JWT         |
| Face Match  | ✅ Complete | face_recognition + Dlib       |
| Voice Match | ✅ Complete | SpeechBrain + Torchaudio      |
| Liveness    | ✅ Complete | MediaPipe FaceMesh            |
| Dashboard   | ✅ Complete | Next.js + Tailwind + Recharts |
| Redis Cache | ✅ Complete | Spring Data Redis             |
| Mobile App  | 🛠️ Phase 3  | React Native (Pending)        |

---

## 🤝 Support

For enterprise licensing or feature customization (Body/Pose detection, IP restriction), contact the BioTrack Dev Team.

© 2026 BioTrack.ai - Secure Biometric Intelligence.
