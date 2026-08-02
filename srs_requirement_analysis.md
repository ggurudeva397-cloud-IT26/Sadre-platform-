# Software Requirement Specification (SRS) & Phase 1 Planning Document
## AI-Powered Enterprise Career Recommendation & Skill Guidance Platform

---

## Executive Summary

The **AI-Powered Enterprise Career Recommendation Platform** is a state-of-the-art software solution designed to bridge the gap between academic education and industry skill requirements. Modern students face significant challenges in identifying suitable career paths due to generic guidance, rapidly evolving technology landscapes, and lack of personalized skill gap insights.

This platform leverages multi-dimensional assessment engines—spanning technical proficiencies, soft skills, aptitude evaluations, academic performance, certified competencies, project portfolios, and psychological/personality profiles—to generate high-precision career recommendations. Driven by hybrid Machine Learning algorithms (combining Content-Based Filtering, Collaborative Filtering, and Large Language Model / Deep Learning contextual embeddings), the platform delivers explainable career match scores, granular skill gap assessments, personalized learning roadmaps, curated project recommendations, and real-time labor market alignments.

Designed to enterprise standards, the system supports multi-tenant role-based operations across Students, Career Counselors, College Placement Officers, Academic Administrators, and System Administrators.

---

## 1. System Scope & Objectives

### 1.1 Project Objectives
- **Personalized Career Discovery**: Provide top-N career matches derived from multi-faceted student attributes with dynamic confidence scores ($0 - 100\%$).
- **Explainable AI (XAI)**: Offer clear justification for every recommendation, highlighting why a career fits a student's profile based on matched attributes.
- **Granular Skill-Gap Analysis**: Identify missing critical skills, tools, and domain knowledge required for targeted roles.
- **Actionable Learning Roadmaps**: Automatically generate step-by-step milestone learning paths, course suggestions, certification tracks, and hands-on portfolio project recommendations.
- **Institutional Analytics**: Equip college placement officers and administrators with aggregate skill distribution, cohort employability indices, and skill deficit reports.

### 1.2 Target Audience & Stakeholders
1. **Students**: Primary users seeking career clarity, skill alignment, and actionable learning guidance.
2. **Career Counselors**: Advisory staff evaluating student profiles, adjusting AI recommendation weights, and conducting 1-on-1 counseling sessions.
3. **Placement Officers**: Institutional staff tracking campus employability metrics, skill trends, and connecting students to recruiter criteria.
4. **College Administrators**: Institutional decision-makers analyzing curriculum alignment against industry demand metrics.
5. **System Administrators**: Technical operations personnel managing user RBAC, platform configurations, security compliance, and ML pipeline maintenance.

---

## 2. Comprehensive Functional Requirements

### FR-01: Authentication & Identity Management
- **FR-01.1 Multi-factor Registration & Login**: Support email/password with OAuth 2.0 / OpenID Connect (Google Workspace, Institutional Single Sign-On / SSO).
- **FR-01.2 Role-Based Access Control (RBAC)**: Enforce granular permissions based on authenticated user role (Student, Counselor, Placement Officer, Admin).
- **FR-01.3 Session & Token Management**: Implement JSON Web Tokens (JWT) with short-lived access tokens (15 mins) and refresh tokens (7 days) stored securely in HTTP-only cookies.
- **FR-01.4 Account Management**: Self-service password reset, email verification, two-factor authentication (2FA/TOTP), and profile privacy toggles.

### FR-02: Comprehensive Student Profile Management
- **FR-02.1 Academic Background**: Store Department/Major, Specialization, Current Semester, Cumulative Grade Point Average (CGPA), key course marks.
- **FR-02.2 Technical Skill Matrix**: Multi-level skill taxonomy (Programming Languages, Frameworks, Cloud Platforms, Databases, Tools) rated by proficiency level (Beginner, Intermediate, Advanced, Expert) and verified years of exposure.
- **FR-02.3 Project & Hackathon Portfolio**: Capture project titles, descriptions, tech stacks used, GitHub repository URLs, live demo links, hackathon achievements, and project complexity ratings.
- **FR-02.4 Certifications & Verified Credentials**: External certifications (AWS, Azure, Coursera, Udemy, etc.), verification IDs, issue dates, and credential URLs.
- **FR-02.5 Soft Skills & Extracurriculars**: Communication, Leadership, Teamwork, Time Management, Problem Solving, and student society participation.
- **FR-02.6 Career Preferences**: Target industries (SaaS, FinTech, EdTech, Healthcare, etc.), preferred work modes (Remote, Hybrid, On-site), location preferences, and target salary ranges.

### FR-03: Multi-Dimensional Assessment Engine
- **FR-03.1 Technical Skill Assessment**: Adaptive quiz modules targeting domain-specific technologies (Data Structures, Web Engineering, Machine Learning, Cloud Systems) with dynamic difficulty scaling based on Item Response Theory (IRT).
- **FR-03.2 Aptitude & Logical Reasoning Module**: Timed evaluations for Quantitative Ability, Logical Reasoning, Verbal Ability, and Analytical Data Interpretation.
- **FR-03.3 Personality Assessment Module**: Standardized Big Five (OCEAN) and Holland Code (RIASEC) psychometric questionnaires to map personality traits to career working environments.
- **FR-03.4 Automated Assessment Scoring**: Real-time scoring, percentile rank generation against cohort benchmarks, and radar chart visual generation.

### FR-04: AI Recommendation & Intelligence Engine
- **FR-04.1 Top-N Career Path Generation**: Generate a ranked list of top 5 to top 10 recommended career paths tailored to the student's holistic profile.
- **FR-04.2 Confidence Score & Match Percentage**: Calculate composite match score ($0-100\%$) broken down into Technical Fit, Aptitude Fit, Personality Fit, and Academic Alignment.
- **FR-04.3 Explainable Recommendation Engine (XAI)**: Generate clear textual explanations detailing key matching criteria (e.g., *"Strong Python & PyTorch skills + High Analytical Aptitude + Investigative RIASEC profile align strongly with Machine Learning Engineer roles"*).
- **FR-04.4 Skill Gap Identification Engine**: Differential comparison between student's current validated skills and target industry role job description vectors, categorizing gaps into *Critical/Mandatory*, *Recommended*, and *Nice-to-have*.

### FR-05: Dynamic Learning Roadmap & Action Plan
- **FR-05.1 Sequential Learning Path**: Milestone-based roadmap spanning 3, 6, or 12-month durations based on student timeline.
- **FR-05.2 Course & Certification Recommender**: Curated list of free/paid courses (Coursera, edX, YouTube, NPTEL) mapped to identified missing skills.
- **FR-05.3 Recommended Hands-on Projects**: AI-suggested project blueprints (with starter guidelines, architecture templates, and desired outcomes) designed to bridge specific skill gaps.
- **FR-05.4 Interview Preparation Generator**: Tailored domain-specific interview question sets, coding challenges, and system design topics for target career roles.

### FR-06: Interactive Student Dashboard
- **FR-06.1 Overview Analytics**: Visualization of Career Readiness Index, assessment completion status, current CGPA vs benchmark, top career matches.
- **FR-06.2 Interactive Skill Radar Chart**: Comparative visual map comparing student skill levels against industry benchmark roles.
- **FR-06.3 Progress Tracker**: Milestone completion metrics for learning roadmaps, saved target roles, and historical score updates.

### FR-07: Report Generation & Export Module
- **FR-07.1 Comprehensive Career Audit PDF**: Exportable, beautifully formatted multi-page PDF document detailing complete assessment results, top recommendations, skill gaps, learning roadmap, and certification advice.
- **FR-07.2 Shareable Verified Credential Profile**: Web URL for public/recruiter sharing with configurable privacy toggles.

### FR-08: Counselor & Placement Officer Portal
- **FR-08.1 Student Cohort Overview**: Filterable table of students by department, CGPA, top career match, readiness score, and risk status.
- **FR-08.2 Counseling Session Logger**: Tools for counselors to override/adjust AI recommendations, leave clinical feedback notes, and schedule follow-ups.
- **FR-08.3 Institutional Skill Analytics**: Heatmaps of institution-wide skill strengths, widespread deficits, and placement suitability metrics.

### FR-09: Administration & System Governance
- **FR-09.1 Career Taxonomy & Role Manager**: Admin interface to add/modify career roles, update skill requirements, salary ranges, and market demand weights.
- **FR-09.2 ML Model Monitoring & Updating**: Model versioning view, drift detection metrics, recommendation feedback logging, and retraining trigger buttons.
- **FR-09.3 Audit Trail & System Logs**: Comprehensive tracking of login activity, score modifications, system errors, and data access requests.

---

## 3. Non-Functional Requirements (NFR)

| NFR Category | Requirement Specification | Metric / Target Standard |
| :--- | :--- | :--- |
| **Performance** | API Response Time for non-AI requests | $< 200 \text{ ms}$ (95th percentile) |
| | AI Recommendation Inference Latency | $< 1.5 \text{ seconds}$ per inference |
| | Page Initial Load Time (FCP) | $< 1.2 \text{ seconds}$ |
| **Scalability** | Concurrent Active Users | Support up to $10,000$ active users without degradation |
| | Database Horizontal Expansion | Auto-scaling application tier & database read-replicas |
| **Availability** | System Operational Uptime | $99.9\%$ Service Level Agreement (SLA) |
| | Disaster Recovery | Recovery Point Objective (RPO) $< 1\text{ hour}$, RTO $< 2\text{ hours}$ |
| **Security** | Data Encryption in Transit | TLS 1.3 for all endpoints |
| | Data Encryption at Rest | AES-256 for database storage and blob assets |
| | OWASP Compliance | Mitigate top 10 vulnerabilities (XSS, CSRF, SQLi, IDOR) |
| **Reliability** | Mean Time Between Failures (MTBF) | $> 720 \text{ hours}$ |
| | Fault Tolerance | Graceful degradation of AI engine to cached rules if model service is offline |
| **Maintainability**| Modular Micro-architecture | Modular API design, strict TypeScript/Python typing, $>80\%$ unit test coverage |
| **Accessibility** | Web Accessibility Compliance | WCAG 2.1 Level AA compliant interface design |
| **Responsiveness**| Multi-device Adaptation | Fully responsive across mobile ($320\text{px}+$), tablet, and desktop ($4\text{K}$) |
| **Usability** | System Usability Scale (SUS) Score | Target SUS score $> 85/100$, intuitive step-by-step onboarding |

---

## 4. User Roles & Permission Matrix

```
Legend: C = Create, R = Read, U = Update, D = Delete, A = Admin/Manage
```

| Feature / Resource | Student | Career Counselor | Placement Officer | Administrator |
| :--- | :---: | :---: | :---: | :---: |
| **Own Student Profile** | C, R, U | R | R | R, D |
| **Complete Assessments** | C, R, U | - | - | - |
| **View AI Recommendations** | R | R | R | R |
| **Download PDF Reports** | R | R | R | R |
| **Counselor Feedback Notes** | R | C, R, U | R | R |
| **Cohort Placement Analytics**| - | R | R, Export | R, Export |
| **Manage Career Taxonomy** | - | - | - | C, R, U, D |
| **ML Model Retraining/Control**| - | - | - | R, A |
| **User & Role Management** | - | - | - | C, R, U, D |

---

## 5. End-to-End User Flow & Journey

```mermaid
flowchart TD
    A[Landing Page] --> B{User Authenticated?}
    B -- No --> C[Register / Login]
    C --> D[Email / SSO Verification]
    B -- Yes --> E[Student Dashboard]
    
    D --> E
    E --> F{Profile Complete?}
    F -- No --> G[Complete Student Profile]
    G --> H[Technical, Academic, Projects, Preferences]
    H --> I[Save Profile]
    F -- Yes --> J{Assessments Completed?}
    
    I --> J
    J -- No --> K[Assessment Portal]
    K --> K1[Technical Diagnostic Quiz]
    K1 --> K2[Aptitude & Reasoning Test]
    K2 --> K3[Personality OCEAN/RIASEC Test]
    K3 --> L[Submit Assessments]
    
    L --> M[AI Recommendation Engine]
    J -- Yes --> M
    
    M --> N[Generate Top 5 Career Recommendations]
    N --> O[Calculate Confidence Scores & Match %]
    O --> P[Perform Skill Gap Differential Analysis]
    P --> Q[Build Personalized Learning Roadmap]
    
    Q --> R[Display Interactive Career Results Dashboard]
    R --> S1[View Explainable AI Match Details]
    R --> S2[Explore Missing Skills & Recommended Courses]
    R --> S3[View Recommended Portfolio Projects]
    R --> S4[Export Detailed PDF Career Audit Report]
    R --> S5[Request 1-on-1 Counselor Review]
```

---

## 6. Core Module Architecture

```
+-----------------------------------------------------------------------------------+
|                                 PRESENTATION LAYER                                |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  | Student Dashboard  |  | Counselor Portal   |  | Admin & Analytics Console   |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
+-----------------------------------------------------------------------------------+
                                         | REST / GraphQL API (HTTPS/WSS)
+-----------------------------------------------------------------------------------+
|                                 APPLICATION LAYER                                 |
|  +------------------+ +------------------+ +------------------+ +---------------+ |
|  | Auth Module      | | Profile Module   | | Assessment Module| | Report Module | |
|  +------------------+ +------------------+ +------------------+ +---------------+ |
|  +------------------+ +------------------+ +------------------+ +---------------+ |
|  | AI Rec Module    | | Roadmap Engine   | | Analytics Engine | | Notification  | |
|  +------------------+ +------------------+ +------------------+ +---------------+ |
+-----------------------------------------------------------------------------------+
                                         | Internal RPC / Async Task Queue (Celery/Redis)
+-----------------------------------------------------------------------------------+
|                             AI & MACHINE LEARNING LAYER                           |
|  +--------------------------+ +--------------------------+ +-------------------+  |
|  | Skill-Role Graph Matcher | | Candidate Ranker XGBoost | | LLM XAI Explain   |  |
|  +--------------------------+ +--------------------------+ +-------------------+  |
+-----------------------------------------------------------------------------------+
                                         | Persistence & Cache
+-----------------------------------------------------------------------------------+
|                                  DATA BASE LAYER                                  |
|  +--------------------------+ +--------------------------+ +-------------------+  |
|  | PostgreSQL (Relational)  | | Vector DB (FAISS/Pinecone| | Redis (Cache/Sess)|  |
|  +--------------------------+ +--------------------------+ +-------------------+  |
+-----------------------------------------------------------------------------------+
```

### Module Descriptions
1. **Authentication & User Management Module**: Manages registration, JWT token generation, session security, password encryption (Argon2/bcrypt), and OAuth integration.
2. **Student Profile Module**: Handles structured CRUD operations for student academic data, verified skills, project links, certifications, and career preferences.
3. **Assessment Engine Module**: Delivers dynamic questions, enforces strict timing constraints, prevents assessment tampering, and computes normalized category sub-scores.
4. **AI Recommendation & Matching Engine**: Integrates a hybrid ML stack (TF-IDF/Vector Embeddings for skill overlap + Gradient Boosted Decision Trees for match probability ranking + LLM for natural language explanation generation).
5. **Skill-Gap & Roadmap Engine**: Executes set-difference algorithms against target role vector requirements to compute exact missing competencies and build chronological milestone paths.
6. **Report Generation Module**: Server-side document rendering service producing high-resolution, vector-graphic PDF career audit reports.
7. **Counselor & Placement Analytics Module**: Aggregates cohort metrics, generates skill heatmaps, manages advisory appointment scheduling and feedback logs.
8. **Notification Module**: Triggers transactional emails, assessment reminders, and roadmap milestone completion alerts via SMTP/WebPush.
9. **Admin & Governance Module**: Controls career taxonomy updates, model performance monitoring, data backups, and security audit logs.

---

## 7. Input Data Model & Schema Specification

The platform ingests structured student inputs across several distinct dimensions:

```json
{
  "student_id": "STU-2026-89412",
  "personal_info": {
    "full_name": "Alex Johnson",
    "department": "Computer Science & Engineering",
    "current_semester": 7,
    "cgpa": 8.65
  },
  "technical_skills": [
    {"name": "Python", "proficiency": "Advanced", "years_experience": 3},
    {"name": "ReactJS", "proficiency": "Intermediate", "years_experience": 2},
    {"name": "PostgreSQL", "proficiency": "Intermediate", "years_experience": 1.5},
    {"name": "Docker", "proficiency": "Beginner", "years_experience": 0.5}
  ],
  "academic_performance": {
    "data_structures": 90,
    "database_systems": 85,
    "algorithms": 88,
    "software_engineering": 92,
    "computer_networks": 78
  },
  "projects": [
    {
      "title": "E-Commerce Microservices Platform",
      "tech_stack": ["Node.js", "MongoDB", "Docker", "RabbitMQ"],
      "github_url": "https://github.com/alexj/ecommerce-micro",
      "complexity_rating": "Advanced"
    }
  ],
  "certifications": [
    {"title": "AWS Certified Cloud Practitioner", "issuer": "Amazon Web Services", "year": 2025}
  ],
  "soft_skills": ["Problem Solving", "Team Leadership", "Written Communication"],
  "career_preferences": {
    "target_industries": ["FinTech", "SaaS Enterprise"],
    "preferred_roles": ["Full Stack Developer", "Backend Engineer", "Cloud Architect"],
    "work_mode": "Hybrid"
  },
  "assessment_scores": {
    "technical_quiz_percentile": 92.4,
    "aptitude": {"quantitative": 85, "logical": 90, "verbal": 82},
    "personality_ocean": {"openness": 88, "conscientiousness": 82, "extraversion": 65, "agreeableness": 75, "neuroticism": 30},
    "riasec_code": "IRC"
  }
}
```

---

## 8. Expected Output Payload & Recommendation Specification

```json
{
  "student_id": "STU-2026-89412",
  "recommendation_timestamp": "2026-08-01T17:00:00Z",
  "top_career_recommendations": [
    {
      "rank": 1,
      "career_title": "Backend Engineering Specialist",
      "match_percentage": 93.5,
      "confidence_score": 0.94,
      "salary_range_usd": {"entry_min": 85000, "entry_max": 115000, "average": 98000},
      "market_demand_trend": "High Growth (+22% YoY)",
      "recommendation_explanation": "Your high scores in Data Structures (90%) and Algorithms (88%), combined with advanced Python skills, intermediate PostgreSQL proficiency, and an Investigative personality profile make you an exceptional fit for Backend Systems Engineering.",
      "match_breakdown": {
        "technical_fit": 95.0,
        "aptitude_fit": 90.0,
        "personality_fit": 92.0,
        "academic_fit": 89.0
      },
      "missing_skills": [
        {"skill": "Redis Caching", "priority": "Critical", "estimated_hours": 15},
        {"skill": "gRPC / Protobuf", "priority": "Recommended", "estimated_hours": 20},
        {"skill": "Kubernetes Orchestration", "priority": "Nice-to-Have", "estimated_hours": 30}
      ],
      "learning_roadmap": [
        {
          "phase": 1,
          "milestone": "Advanced Data Persistence & Caching",
          "duration": "4 Weeks",
          "target_skills": ["Redis", "Query Optimization"],
          "recommended_courses": ["Redis University: RU101", "PostgreSQL High Performance"],
          "recommended_project": "Build an In-Memory Caching Proxy for Microservices"
        },
        {
          "phase": 2,
          "milestone": "High-Performance RPC & Distributed Messaging",
          "duration": "4 Weeks",
          "target_skills": ["gRPC", "RabbitMQ / Kafka"],
          "recommended_courses": ["gRPC Masterclass - Udemy"],
          "recommended_project": "Develop Event-Driven Order Processing System"
        }
      ]
    }
  ]
}
```

---

## 9. Core Business Rules

1. **Rule BR-01 (Mandatory Assessment Prerequisites)**: A student cannot trigger AI career recommendations or download PDF reports until all three core assessment modules (Technical Diagnostic, Aptitude, and Personality) are $100\%$ completed.
2. **Rule BR-02 (Recommendation Diversity Guarantee)**: The engine must always produce a minimum of 5 distinct career path options ranked by match score to prevent narrowing student options prematurely.
3. **Rule BR-03 (Confidence Threshold Gate)**: Any career recommendation with a calculated model confidence score below $60\%$ must be flagged with a visual warning: *"Requires Additional Assessment / Counselor Consultation"*.
4. **Rule BR-04 (Skill Weighting Balance)**: The recommendation calculation algorithm must enforce balanced weighting:
   - Technical Skills & Assessment: $40\%$
   - Aptitude & Problem Solving: $25\%$
   - Academic Performance (CGPA & Coursework): $20\%$
   - Personality & Work Style Alignment: $15\%$
5. **Rule BR-05 (Counselor Override Auditing)**: Counselors may manually adjust candidate career recommendation rankings for a student, but the system must maintain the original AI output side-by-side with an immutable audit log explaining the counselor's manual override reason.
6. **Rule BR-06 (Assessment Retake Cooldown)**: Students are limited to retaking standardized skill and aptitude assessments once every 30 days to prevent pattern memorization bias.

---

## 10. Constraints, Bias Mitigation & Data Privacy

### 10.1 System & Data Constraints
- **Cold-Start Problem**: New career roles or new student profiles with sparse skill entries rely on content-based skill graph fallback before collaborative filtering vectors accumulate.
- **Dataset Freshness**: Industry job role taxonomy and skill demand vectors must be refreshed bi-monthly via web scrapers and API feeds (e.g., Lightcast, O*NET, LinkedIn API).

### 10.2 AI Ethics & Bias Mitigation
- **Demographic Neutrality**: Machine Learning models are strictly prohibited from using gender, age, ethnicity, zip code, or institutional prestige as features in recommendation inference.
- **Explainability Compliance**: Black-box model predictions are paired with interpretable proxy explanations (SHAP / LIME values) to ensure transparency.

### 10.3 Data Privacy & Governance
- **GDPR / FERPA Compliance**: Student academic records and assessment data are protected. Students retain rights to export or permanently erase their data (*Right to be Forgotten*).
- **Data Anonymization**: All datasets exported for ML model retraining are completely scrubbed of personally identifiable information (PII).

---

## 11. Success Metrics & Performance KPIs

```
+------------------------------------+------------------------------------+
| METRIC CATEGORY                    | TARGET KPI                         |
+------------------------------------+------------------------------------+
| Recommendation Accuracy            | > 88% student & counselor rating   |
| Assessment Completion Rate         | > 85% of registered students       |
| Latency / Prediction Speed         | < 1.5s end-to-end model inference  |
| Report Download Rate               | > 75% of active users              |
| Platform 30-Day Retention          | > 60% returning weekly             |
| Placement Alignment Rate           | > 80% placement in top-3 recs      |
+------------------------------------+------------------------------------+
```

---

## 12. Comprehensive Risk Analysis & Mitigation Matrix

| Risk ID | Risk Category | Risk Description | Probability | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **RSK-01** | AI / ML | Model hallucination or inaccurate skill gap mapping in niche fields | Medium | High | Implement human-in-the-loop validation by Career Counselors; cross-validate with O*NET taxonomy. |
| **RSK-02** | Security | Unauthorized access to confidential student academic records | Low | Critical | Strict RBAC, HTTP-only JWTs, AES-256 database encryption, and penetration testing. |
| **RSK-03** | Performance | High system response latency during campus-wide assessment drives | High | Medium | Autoscaling container instances (Kubernetes/ECS), Redis caching for static questions and taxonomy. |
| **RSK-04** | Business | Low student engagement with generated learning roadmaps | Medium | High | Gamification (progress badges, milestone streaks) and integrated email nudge notifications. |
| **RSK-05** | Data | Cold-start issue for fresh career roles with no historical student records | High | Medium | Fallback to graph-based skill similarity algorithms and hybrid rule-based matching. |

---

## 13. System Feature List (Categorized F01 - F25)

### Core Authentication & User Roles
- **F01**: Student Self-Registration & Email Verification
- **F02**: OAuth2 Single Sign-On (Google / Microsoft)
- **F03**: Role-Based User Access Control (RBAC)
- **F04**: Password Management & 2FA Security

### Profile & Skills Management
- **F05**: Multi-Tab Student Profile Builder (Academic, Technical, Projects, Certifications)
- **F06**: Dynamic Skill Taxonomy Auto-complete Engine
- **F07**: GitHub Repository Integrator & Automated Project Parser
- **F08**: Career Preference & Work Environment Preference Selector

### Multi-Dimensional Assessment
- **F09**: Timed Diagnostic Technical Quiz Engine with Adaptive Questions
- **F10**: Quantitative, Logical & Verbal Aptitude Testing Suite
- **F11**: Psychometric OCEAN & Holland RIASEC Personality Assessment
- **F12**: Real-time Assessment Anti-Cheating & Tab-Switch Monitor

### AI Recommendation & Intelligence
- **F13**: Multi-Criteria Top-N Career Path Generator
- **F14**: Dynamic Match Percentage & Model Confidence Score Renderer
- **F15**: Natural Language Explainable AI (XAI) Recommendation Justifier
- **F16**: Differential Skill Gap Matrix Calculator

### Roadmaps & Learning Guidance
- **F17**: Milestone-Based 3/6/12 Month Interactive Learning Roadmap
- **F18**: Curated Course & Official Certification Recommender
- **F19**: Hands-on Portfolio Project Blueprint Generator
- **F20**: Domain-Specific Interview Question & Coding Prep Package

### Dashboards, Reports & Analytics
- **F21**: Student Interactive Career Readiness Dashboard with Skill Radar
- **F22**: Server-side High-Resolution PDF Career Audit Report Generator
- **F23**: Placement Officer Cohort Analytics & Skill Heatmap Portal
- **F24**: Counselor Review & Manual Override Workspace
- **F25**: System Administrator ML Model Retraining & Audit Log Console

---

## 14. Development Roadmap & Phase-by-Phase Plan

```
PHASE 1: Planning, Architecture & Requirements (Weeks 1-2) [CURRENT PHASE]
├── SRS Finalization & Business Rule Alignment
├── System Architecture & Database Schema Design
└── UI/UX Wireframing & Design System Specification

PHASE 2: Core Foundation & Profile System (Weeks 3-4)
├── Database Migration Scripts & ORM Models
├── Auth Module (JWT, RBAC, OAuth2) Implementation
└── Student Profile CRUD & Skill Taxonomy Backend

PHASE 3: Assessment Engine Development (Weeks 5-6)
├── Diagnostic Quiz Engine Backend & Question Bank Data
├── Aptitude & Personality Test Scoring Engines
└── Front-end Assessment Player with Timers & Security

PHASE 4: AI Engine & Matching Pipeline (Weeks 7-9)
├── Skill-Role Vector Space Embeddings & Distance Calculator
├── XGBoost Candidate Ranker & Confidence Score Model
├── LLM Explanation Generator Integration
└── Skill-Gap Differential Engine

PHASE 5: Learning Roadmap & Report Engine (Weeks 10-11)
├── Milestone Roadmap Generation Logic
├── Server-Side PDF Report Generation Engine (Puppeteer/ReportLab)
└── Student Dashboard & Interactive Skill Radar Components

PHASE 6: Counselor/Admin Portal & Institutional Analytics (Weeks 12-13)
├── Counselor Review & Override Workspace
├── Placement Officer Cohort Analytics & Heatmaps
└── System Admin Console & Model Health Monitor

PHASE 7: Integration, Testing, Optimization & Deployment (Weeks 14-16)
├── End-to-End System Integration Testing
├── Security Audit, Penetration Testing & Load Testing (JMeter)
└── Production Deployment (Docker, Kubernetes, CI/CD Pipeline)
```

---

## 15. Milestone Plan

| Milestone | Deliverable Goal | Target Timeline | Verification Criteria |
| :--- | :--- | :---: | :--- |
| **M1** | SRS Approval, DB Schema & Architecture Freeze | End of Week 2 | Document sign-off, ERD schema validation |
| **M2** | Working Auth, Student Profile & Skill Taxonomy | End of Week 4 | $100\%$ API test coverage for User & Profile CRUD |
| **M3** | Functional Multi-Dimensional Assessment Suite | End of Week 6 | Assessment scoring accuracy verified against test vectors |
| **M4** | AI Recommendation & Skill Gap Engine Operational | End of Week 9 | Inference latency $<1.5\text{s}$, XAI output verified |
| **M5** | Full Student Experience (Dashboard, Roadmap & PDF) | End of Week 11 | End-to-end user path execution, high-res PDF export |
| **M6** | Counselor Portal, Admin Console & Final Production Launch | End of Week 16 | Successful load test ($10,000$ users), Zero critical vulnerabilities |

---

## 16. Requirement Traceability Matrix (RTM)

| Req ID | Description | Feature ID | Tech Stack Component | Test Case ID |
| :--- | :--- | :---: | :--- | :--- |
| **FR-01.2**| Role-Based Access Control | F03 | FastAPI / Auth Middleware | TC-AUTH-002 |
| **FR-02.2**| Technical Skill Matrix & Taxonomy | F05, F06 | PostgreSQL / Redis Cache | TC-PROF-005 |
| **FR-03.1**| Adaptive Technical Assessment | F09 | Python Quiz Engine | TC-EVAL-001 |
| **FR-03.3**| Personality Assessment (OCEAN/RIASEC) | F11 | Psychometric Scoring Engine | TC-EVAL-003 |
| **FR-04.1**| Top-N Career Recommendation | F13 | Vector DB / XGBoost Model | TC-AI-001 |
| **FR-04.3**| Explainable AI Recommendations | F15 | LangChain / LLM API | TC-AI-004 |
| **FR-04.4**| Skill Gap Differential Analysis | F16 | Python Set-Difference Engine | TC-AI-005 |
| **FR-05.1**| Milestone Learning Roadmap | F17 | Roadmap Generation Service | TC-ROADMAP-001 |
| **FR-07.1**| Export PDF Career Report | F22 | PDF Generation Service | TC-REP-001 |
| **FR-08.1**| Cohort Placement Analytics | F23 | Next.js / Recharts | TC-ADMIN-003 |

---

## 17. Acceptance Criteria (Sample Core User Stories)

### User Story US-01: AI Recommendation Generation
> **As a** Student  
> **I want to** receive personalized career recommendations with match scores and explanations  
> **So that** I can confidently choose a career path aligned with my strengths and interests.

- **Given** I have completed $100\%$ of my profile, technical quiz, aptitude test, and personality assessment,
- **When** I click *"Generate Career Recommendations"*,
- **Then** the system should display top 5 career paths within 1.5 seconds,
- **And** each career path should display a Match Percentage ($0-100\%$), a Model Confidence Score, a clear XAI text explanation, a list of missing skills, and a sequential learning roadmap.

### User Story US-02: PDF Career Audit Report Export
> **As a** Student or Career Counselor  
> **I want to** export a detailed PDF report of my career evaluation  
> **So that** I can review offline or share with mentors and recruiters.

- **Given** I am viewing my career recommendations dashboard,
- **When** I click *"Download PDF Career Audit Report"*,
- **Then** a multi-page PDF document should be compiled server-side and downloaded within 3 seconds,
- **And** the document must contain my academic summary, radar chart, top 5 recommendations, skill gap matrix, and milestone roadmap.

### User Story US-03: Counselor Override & Feedback
> **As a** Career Counselor  
> **I want to** review student recommendations and add advisory notes or adjust career rankings  
> **So that** I can provide tailored human mentorship alongside AI suggestions.

- **Given** I am logged into the Counselor Portal and viewing a specific student's profile,
- **When** I add advisory notes and adjust a recommended career's priority rank,
- **Then** the updated ranking and note should be saved in the database,
- **And** the student's dashboard should visually indicate both the original AI recommendation and the counselor's verified advice.

---

## 18. Future Scope & System Enhancements

1. **AI Resume & Portfolio Parser**: Automated extraction of skills, experience, and project details directly from uploaded PDF resumes.
2. **AI Career Conversational Chatbot**: 24/7 interactive virtual career counselor providing conversational advice and interview coaching.
3. **Real-time Live Job Market Feed**: API integrations with LinkedIn, Indeed, and Glassdoor to present live open job positions matching top recommended career roles.
4. **AI Mock Interview Simulator**: Audio/video AI interview practice module with speech-to-text feedback on technical accuracy and communication skills.
5. **Scholarship & Higher Education Matcher**: Recommendations for graduate study programs and global academic scholarships aligned with career goals.
