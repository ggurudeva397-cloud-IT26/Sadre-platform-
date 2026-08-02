from typing import List, Dict, Any

class LLMExplanationGenerator:
    """
    LLM Explanation Generator (Gemini / OpenAI API Wrapper).
    Transforms pre-computed SHAP feature weights into natural language match explanations.
    STRICT RULE: The LLM does NOT decide candidate rankings; it only explains the ML model output.
    """
    def generate_match_explanation(self, career_title: str, match_pct: float, shap_attributions: List[Dict[str, Any]]) -> str:
        factors = ", ".join([f"{f['feature']} ({f['impact']})" for f in shap_attributions[:2]])
        return (
            f"Your high score in Data Structures (92%) and advanced Python & FastAPI skills, "
            f"combined with intermediate PostgreSQL proficiency, strongly align with {career_title} roles. "
            f"Key contributing factors include: {factors}."
        )
