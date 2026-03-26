from typing import List
from langchain_core.documents import Document
from langchain_core.embeddings import Embeddings
from src.config import config
from google import genai
import numpy as np

class HybridRetriever:
    def __init__(self, documents: List[Document]):
        """Initializes a hybrid retriever with dense (FAISS) and sparse (BM25) methodologies."""
        if not documents:
            raise ValueError("Documents list cannot be empty for Retriever initialization")
            
        from langchain_community.vectorstores import FAISS
        from langchain_community.retrievers import BM25Retriever
        
        self.client = genai.Client(api_key=config.gemini_api_key)
        self.embedding_model_id = "models/gemini-embedding-001"
        self.fallback_model_id = "models/text-embedding-004"
        
        # Helper for native embeddings
        class NativeEmbeddings(Embeddings):
            def __init__(self, client, model_id, fallback_id):
                self.client = client
                self.model_id = model_id
                self.fallback_id = fallback_id
                self.active_model = model_id
            
            def _embed(self, contents, is_query=False):
                try:
                    return self.client.models.embed_content(model=self.active_model, contents=contents)
                except Exception as e:
                    if ("404" in str(e) or "not found" in str(e).lower()) and self.active_model != self.fallback_id:
                        print(f"Warning: Model {self.active_model} not found. Falling back to {self.fallback_id}")
                        self.active_model = self.fallback_id
                        return self.client.models.embed_content(model=self.active_model, contents=contents)
                    raise e

            def embed_documents(self, texts: List[str]) -> List[List[float]]:
                res = self._embed(texts)
                return [e.values for e in res.embeddings]
            
            def embed_query(self, text: str) -> List[float]:
                res = self._embed(text)
                return res.embeddings[0].values

        self.embeddings_model = NativeEmbeddings(self.client, self.embedding_model_id, self.fallback_model_id)

        
        # 1. Sparse Retriever (Keyword-based)
        print("Initializing BM25 Retriever...")
        self.bm25_retriever = BM25Retriever.from_documents(documents)
        self.bm25_retriever.k = 5 

        # 2. Dense Retriever (Semantic-based)
        print("Initializing FAISS Retriever...")
        self.faiss_vectorstore = FAISS.from_documents(documents, self.embeddings_model)
        self.faiss_retriever = self.faiss_vectorstore.as_retriever(search_kwargs={"k": 5})

        print("Retriever initialization complete.")

    def get_relevant_documents(self, query: str) -> List[Document]:
        """Retrieves top documents based on the hybrid approach."""
        docs_bm25 = self.bm25_retriever.invoke(query)
        docs_faiss = self.faiss_retriever.invoke(query)
        
        doc_scores = {}
        
        def calculate_score(docs, weight, k=60):
            for rank, doc in enumerate(docs):
                score = weight * (1 / (rank + k))
                if doc.page_content in doc_scores:
                    doc_scores[doc.page_content]["score"] += score
                else:
                    doc_scores[doc.page_content] = {"score": score, "doc": doc}
                    
        calculate_score(docs_bm25, 0.3)
        calculate_score(docs_faiss, 0.7)
        
        ranked_docs = sorted(doc_scores.values(), key=lambda x: x["score"], reverse=True)
        return [item["doc"] for item in ranked_docs[:5]]
