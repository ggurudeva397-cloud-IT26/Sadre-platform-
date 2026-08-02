from fastapi import APIRouter, status
from typing import Dict, Any, List
from app.ai_engine.pipeline import recommendation_pipeline

router = APIRouter(prefix="/recommendation", tags=["Career Recommendations"])

# Sample taxonomy for pipeline execution
SAMPLE_CAREER_TAXONOMY = [
    {
        "title": "Backend Systems Engineer",
        "industry": "Cloud Infrastructure / FinTech",
        "required_skills": [
            {"name": "Redis Caching & PubSub", "category": "Database", "priority": "Critical", "estimatedHours": 15},
            {"name": "gRPC & Protobuf", "category": "Backend", "priority": "Recommended", "estimatedHours": 20},
            {"name": "Kubernetes Orchestration", "category": "DevOps", "priority": "Optional", "estimatedHours": 35}
        ]
    },
    {
        "title": "Full Stack Web Architect",
        "industry": "SaaS Enterprise / Consumer Tech",
        "required_skills": [
            {"name": "Next.js App Router", "category": "Frontend", "priority": "Critical", "estimatedHours": 20},
            {"name": "GraphQL & Apollo", "category": "API Design", "priority": "Recommended", "estimatedHours": 15}
        ]
    },
    {
        "title": "Machine Learning / AI Engineer",
        "industry": "Artificial Intelligence & Deep Tech",
        "required_skills": [
            {"name": "PyTorch & Neural Networks", "category": "Machine Learning", "priority": "Critical", "estimatedHours": 40},
            {"name": "Vector Databases (FAISS)", "category": "AI Tools", "priority": "Critical", "estimatedHours": 15}
        ]
    }
]

@router.get("/generate", status_code=status.HTTP_200_OK)
async def generate_career_recommendations() -> Dict[str, Any]:
    """
    Triggers the Hybrid AI Engine Pipeline (Sentence Transformers + XGBoost + SHAP XAI + LLM Explanation).
    Returns Top 5 ranked career paths with match scores, confidence metrics, and milestone roadmaps.
    """
    student_profile = {
        "cgpa": 8.65,
        "technical_score": 88,
        "logical_score": 92,
        "quant_score": 85,
        "openness": 88,
        "skills": ["Python", "React.js", "PostgreSQL", "Docker", "FastAPI"]
    }

    top_5_matches = recommendation_pipeline.run_pipeline(student_profile, SAMPLE_CAREER_TAXONOMY)

    return {
        "status": "success",
        "pipeline_version": "v2.4-hybrid-xgboost-shap",
        "top_career_recommendations": top_5_matches
    }
