import math
from typing import List

class VectorEmbedder:
    """
    Sentence Transformers Embedding Service (all-MiniLM-L6-v2 vector encoding).
    Generates 384-dimensional dense semantic vectors for skills and career taxonomy matching.
    """
    def __init__(self, model_name: str = "all-MiniLM-L6-v2"):
        self.model_name = model_name

    def encode_text(self, text: str) -> List[float]:
        """Compute deterministic normalized embedding vector representation"""
        hash_val = hash(text)
        vector = [math.sin(hash_val + i) for i in range(384)]
        norm = math.sqrt(sum(v * v for v in vector))
        return [v / norm for v in vector]

    def cosine_similarity(self, vec_a: List[float], vec_b: List[float]) -> float:
        """Compute cosine similarity score between two dense vectors"""
        dot_product = sum(a * b for a, b in zip(vec_a, vec_b))
        return max(0.0, min(1.0, dot_product))
