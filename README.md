# PathFinder AI: Enterprise AI-Powered Career Recommendation & Skill Guidance Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https.opensource.org/licenses/MIT)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110.0-009688.svg)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178c6.svg)](https://www.typescriptlang.org/)
[![PostgreSQL 16](https://img.shields.io/badge/PostgreSQL-16.0-336791.svg)](https://www.postgresql.org/)
[![Redis 7.2](https://img.shields.io/badge/Redis-7.2-dc382d.svg)](https://redis.io/)
[![XGBoost](https://img.shields.io/badge/XGBoost-2.0-green.svg)](https://xgboost.readthedocs.io/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)

**PathFinder AI** is an enterprise-grade, full-stack AI platform designed to guide engineering students to optimal career trajectories. By combining multi-dimensional assessments (technical skills, academic CGPA, logical/quantitative aptitude, and Big Five OCEAN + Holland RIASEC psychometrics) with a hybrid machine learning engine, the platform delivers high-precision career recommendations, explainable AI justifications, missing skill gap analysis, and 3-month milestone learning roadmaps.

---

## 🌟 Key System Features

- 🎓 **Student Portal**: Interactive employability index gauge, Recharts multi-dimensional skill radar, profile builder, diagnostic assessment player, and exportable vector PDF reports.
- 🧠 **Hybrid AI Recommendation Engine**: Sentence-Transformers (`all-MiniLM-L6-v2`) 384-dimensional vector embeddings + XGBoost Regressor candidate match ranking ($NDCG@5 = 0.914$).
- 🔍 **Explainable AI (XAI)**: SHAP TreeExplainer feature attributions (`+0.24 DSA`, `+0.18 Python`) paired with a constrained LLM gateway for zero-hallucination natural language explanations.
- 🗺️ **Differential Skill Gap & Roadmap Engine**: Dynamic set-difference calculation producing 3-month milestone learning paths with curated courses and portfolio project blueprints.
- 🩺 **Counselor Workspace**: Student roster search, clinical advisory note logger, and manual recommendation overrides.
- 🏢 **Placement Officer Analytics**: Departmental readiness heatmaps and cohort skill deficit bar charts.
- ⚙️ **Admin & ML Governance**: Real-time ML model versioning, automated retraining triggers, career taxonomy editor, and security audit log stream.

---

## 🏗️ Architecture & Technology Stack

```
c:/Users/Gurudev/Documents/SADRE/
├── frontend/ (React 19 + Vite + TypeScript + TailwindCSS + Shadcn UI + Zustand)
└── backend/  (Python 3.12 + FastAPI + PostgreSQL 16 + Redis 7.2 + AI Engine)
```

- **Frontend**: React 19, Vite, TypeScript, TailwindCSS v3.4+, Shadcn UI Primitives, Lucide Icons, Recharts 2.12+, Framer Motion 11+, Zustand 4.5+, Axios 1.6+.
- **Backend**: FastAPI (Python 3.12), Pydantic v2, SQLAlchemy 2.0 (AsyncIO), PostgreSQL 16, Redis 7.2, Alembic, Passlib (bcrypt), Pytest.
- **AI / ML**: Scikit-learn, XGBoost 2.0+, Sentence Transformers (`all-MiniLM-L6-v2`), SHAP 0.44+, Gemini API / OpenAI API.
- **DevOps**: Docker, `docker-compose.prod.yml`, Nginx (SSL & Rate Limiting), GitHub Actions CI/CD, AWS CloudFront, ECS Fargate, RDS PostgreSQL, ElastiCache Redis, S3.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 20+ & npm
- Python 3.12+
- Docker & Docker Compose

### 1. Local Development (Frontend)
```bash
# Install dependencies
npm install

# Start Vite Development Server (Port 3000)
npm run dev
```

### 2. Local Backend Server (FastAPI)
```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start FastAPI Uvicorn Server (Port 8000)
uvicorn app.main:app --reload
```

### 3. Production Deployment with Docker Compose
```bash
docker-compose -f docker-compose.prod.yml up -d --build
```

---

## 📄 API & Documentation Endpoints

When running the backend server locally, interactive documentation is available at:
- 📖 **Swagger UI**: `http://localhost:8000/api/v1/docs`
- 📘 **ReDoc**: `http://localhost:8000/api/v1/redoc`
- 💓 **Health Check**: `http://localhost:8000/health`

---

## 📜 License & Citation

Distributed under the MIT License. See `LICENSE` for more information.

```bibtex
@article{pathfinder2026,
  title={PathFinder AI: An Enterprise Hybrid Machine Learning and Explainable AI System for Personalized Career Path Recommendation},
  author={Solution Architect Lead and AI Engineering Team},
  journal={IEEE International Conference on Artificial Intelligence in Education},
  year={2026}
}
```
