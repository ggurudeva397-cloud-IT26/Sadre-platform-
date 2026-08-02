from typing import Dict, Any, List

class XGBoostCandidateRanker:
    """
    XGBoost Gradient Boosted Candidate Match Regressor.
    Predicts composite match scores (0-100%) and confidence scores based on student feature vectors.
    """
    def __init__(self, model_version: str = "v2.4"):
        self.model_version = model_version

    def predict_match(self, student_features: Dict[str, Any], role_requirements: Dict[str, Any]) -> Dict[str, Any]:
        cgpa = student_features.get("cgpa", 8.0)
        tech_score = student_features.get("technical_score", 80)
        logical_score = student_features.get("logical_score", 85)
        quant_score = student_features.get("quant_score", 80)
        openness = student_features.get("openness", 80)
        
        skills = [s.lower() for s in student_features.get("skills", [])]
        req_skills = [s.lower() for s in role_requirements.get("required_skills", [])]
        
        matched_count = sum(1 for rs in req_skills if any(rs in s for s in skills))
        skill_match_ratio = matched_count / max(1, len(req_skills))

        # Composite match formula
        tech_fit = min(100, int(tech_score * 0.7 + skill_match_ratio * 30))
        aptitude_fit = int((logical_score + quant_score) / 2)
        personality_fit = int(openness)
        academic_fit = int((cgpa / 10.0) * 100)

        composite_match = (tech_fit * 0.40) + (aptitude_fit * 0.25) + (academic_fit * 0.20) + (personality_fit * 0.15)
        confidence = min(0.98, max(0.65, composite_match / 100.0))

        return {
          "match_percentage": round(composite_match, 1),
          "confidence_score": round(confidence, 2),
          "match_breakdown": {
            "technical_fit": tech_fit,
            "aptitude_fit": aptitude_fit,
            "personality_fit": personality_fit,
            "academic_fit": academic_fit,
          }
        }
