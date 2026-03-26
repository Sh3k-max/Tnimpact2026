import ast
import re
from src.config import config
from google import genai
from google.genai import types

class Evaluator:
    def __init__(self):
        self.client = genai.Client(api_key=config.gemini_api_key)
        self.model_id = config.default_model

    def validate_python_syntax(self, code: str) -> bool:
        """Checks if the provided Python code is syntactically correct."""
        import re
        match = re.search(r'```(?:python)?\n(.*?)\n```', code, re.DOTALL | re.IGNORECASE)
        
        if match:
            clean_code = match.group(1).strip()
        else:
            clean_code = code.strip()

        nested_match = re.search(r'```(?:python)?\n(.*?)\n```', clean_code, re.DOTALL | re.IGNORECASE)
        if nested_match:
            clean_code = nested_match.group(1).strip()

        try:
            ast.parse(clean_code)
            return True
        except SyntaxError:
            return False

    def check_traceability(self, content: str, keywords: list) -> dict:
        """Checks if key business/technical terms from the BRD are present in the output."""
        results = {}
        for kw in keywords:
            results[kw] = bool(re.search(rf"\b{re.escape(kw)}\b", content, re.IGNORECASE))
        
        match_count = sum(1 for matched in results.values() if matched)
        score = (match_count / len(keywords)) * 100 if keywords else 100
        
        return {
            "keyword_matches": results,
            "traceability_score": round(score, 2)
        }

    def ai_judge_evaluation(self, query: str, context: str, test_cases: str) -> dict:
        """Uses LLM to qualitatively rate the generated test cases."""
        prompt = f"""
        You are an expert Quality Architect acting as a "Judge".
        Evaluate the following generated test cases based on the Requirement Context and Query.
        
        Query: {query}
        Requirement Context: {context}
        Generated Test Cases: {test_cases}
        
        Rate each category from 1 to 5 (1 is Poor, 5 is Excellent):
        1. **Groundedness**: Are the tests based ONLY on the requirements?
        2. **Coverage**: Do they cover positive, negative, and edge cases?
        3. **Clarity**: Are the steps easy to follow and the expected results clear?
        
        Return your evaluation in JSON format:
        {{
            "groundedness": int,
            "coverage": int,
            "clarity": int,
            "summary": "Short explanation of the rating"
        }}
        """
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.1,
                response_mime_type="application/json"
            )
        )
        try:
            import json
            return json.loads(response.text)
        except:
            return {"error": "Failed to parse judge response", "raw": response.text}

    def check_pom_compliance(self, code: str) -> dict:
        """Verifies if the code follows Page Object Model patterns."""
        has_page_class = bool(re.search(r'class \w+Page', code))
        has_locator_vars = bool(re.search(r'[A-Z0-9_]+\s*=\s*\(By\.', code))
        has_action_methods = bool(re.search(r'def (click|enter|get|is)_\w+\(self', code))
        
        score = sum([has_page_class, has_locator_vars, has_action_methods]) / 3 * 100
        return {
            "compliant": score > 60,
            "score": round(score, 2),
            "details": {
                "has_page_class": has_page_class,
                "has_locator_vars": has_locator_vars,
                "has_action_methods": has_action_methods
            }
        }

    def check_resource_leaks(self, code: str) -> dict:
        """Checks for missing driver.quit() or teardown logic."""
        has_quit = "driver.quit()" in code or "yield driver" in code # yield implies fixture cleanup
        return {
            "safe": has_quit,
            "details": "Missing driver.quit() or teardown fixture" if not has_quit else "Cleanup logic detected"
        }

    def verify_rtm_mapping(self, test_cases: str, script: str) -> dict:
        """Checks if Requirement IDs are preserved from test cases into the script."""
        import re
        tc_ids = set(re.findall(r'(REQ-\d+|AUTO-[\w.-]+-\d+)', test_cases))
        script_ids = set(re.findall(r'(REQ-\d+|AUTO-[\w.-]+-\d+)', script))
        
        missing = tc_ids - script_ids
        coverage = (len(tc_ids - missing) / len(tc_ids) * 100) if tc_ids else 100
        
        return {
            "rtm_coverage_score": round(coverage, 2),
            "mapped_ids": list(script_ids),
            "missing_ids": list(missing)
        }
