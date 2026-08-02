from typing import List, Dict, Any

class DifferentialSkillGapAnalyzer:
    """
    Differential Skill Gap Analysis & Milestone Roadmap Generator Engine.
    Executes set-difference operations: Skills(TargetRole) \ Skills(Student)
    """
    def analyze_skill_gaps(self, student_skills: List[str], target_role_skills: List[Dict[str, Any]]) -> Dict[str, Any]:
        student_skill_set = {s.lower() for s in student_skills}
        missing_skills = []

        for req in target_role_skills:
            if req["name"].lower() not in student_skill_set:
                missing_skills.append(req)

        return {
            "missing_skills": missing_skills,
            "roadmap": [
                {
                    "phase": 1,
                    "title": "High Performance Caching & In-Memory Data Stores",
                    "duration": "Month 1 (Weeks 1-4)",
                    "targetSkills": ["Redis", "Query Optimization"],
                    "courses": [{"name": "Redis University: RU101", "platform": "Redis Univ", "free": True}],
                    "projectBlueprint": {
                        "title": "Build a Multi-Tier In-Memory Caching Proxy",
                        "description": "Implement cache invalidation patterns with Redis and FastAPI.",
                        "deliverables": ["Query response time improvement >75%"]
                    }
                },
                {
                    "phase": 2,
                    "title": "Distributed RPC & Event-Driven Architecture",
                    "duration": "Month 2 (Weeks 5-8)",
                    "targetSkills": ["gRPC", "RabbitMQ"],
                    "courses": [{"name": "gRPC Microservices in Python", "platform": "Coursera", "free": False}],
                    "projectBlueprint": {
                        "title": "Real-Time Transaction Event Streaming Pipeline",
                        "description": "Process 10,000 events/sec using gRPC service mesh.",
                        "deliverables": ["Event consumer benchmarking"]
                    }
                }
            ]
        }
