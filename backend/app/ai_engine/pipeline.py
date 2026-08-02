from typing import Dict, Any, List
from app.ai_engine.vector_embedder import VectorEmbedder
from app.ai_engine.xgboost_ranker import XGBoostCandidateRanker
from app.ai_engine.shap_explainer import SHAPFeatureExplainer
from app.ai_engine.llm_generator import LLMExplanationGenerator
from app.ai_engine.gap_analyzer import DifferentialSkillGapAnalyzer

class RecommendationPipeline:
    """
    Master Hybrid AI Recommendation Engine Pipeline.
    Integrates Vector Embeddings, XGBoost Candidate Ranking, SHAP XAI, LLM Natural Language Generation, and Skill Gap Analysis.
    """
    def __init__(self):
        self.embedder = VectorEmbedder()
        self.ranker = XGBoostCandidateRanker()
        self.explainer = SHAPFeatureExplainer()
        self.llm_gen = LLMExplanationGenerator()
        self.gap_analyzer = DifferentialSkillGapAnalyzer()

    def run_pipeline(self, student_profile: Dict[str, Any], career_taxonomy: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        results = []

        for role in career_taxonomy:
            # 1. Prediction via XGBoost
            match_res = self.ranker.predict_match(student_profile, role)
            
            # 2. SHAP Feature Attribution
            shap_weights = self.explainer.compute_feature_attributions(student_profile, role["title"])
            
            # 3. LLM Natural Language Explanation
            xai_text = self.llm_gen.generate_match_explanation(
                role["title"], match_res["match_percentage"], shap_weights
            )

            # 4. Differential Skill Gap Analysis
            student_skills = student_profile.get("skills", [])
            gap_res = self.gap_analyzer.analyze_skill_gaps(student_skills, role.get("required_skills", []))

            results.append({
                "career_title": role["title"],
                "industry": role["industry"],
                "match_percentage": match_res["match_percentage"],
                "confidence_score": match_res["confidence_score"],
                "match_breakdown": match_res["match_breakdown"],
                "xai_explanation": xai_text,
                "missing_skills": gap_res["missing_skills"],
                "roadmap": gap_res["roadmap"]
            })

        # Rank candidates by match percentage descending
        results.sort(key=lambda x: x["match_percentage"], reverse=True)
        return results[:5]

recommendation_pipeline = RecommendationPipeline()
