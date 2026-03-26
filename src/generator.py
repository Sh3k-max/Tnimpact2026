import os
from src.config import config
from google import genai
from google.genai import types
import PIL.Image

class TestGenerator:
    def __init__(self, retriever):
        self.retriever = retriever
        self.client = genai.Client(api_key=config.gemini_api_key)
        self.analysis_model = config.analysis_model
        self.coding_model = config.coding_model
        # For backward compatibility / default
        self.model_id = config.default_model

    def _generate_response(self, prompt: str, input_query: str, model_id: str = None, temperature: float = 0.2) -> str:
        """Helper to invoke the retriever and LLM using a given prompt."""
        active_model = model_id or self.model_id
        
        # 1. Retrieve Context
        context = ""
        if self.retriever:
            relevant_docs = self.retriever.get_relevant_documents(input_query)
            context_parts = []
            for doc in relevant_docs:
                req_id = doc.metadata.get("requirement_id", "N/A")
                context_parts.append(f"[{req_id}] {doc.page_content}")
            context = "\n\n".join(context_parts)
        else:
            context = "No specific requirement context available."

        # Manually format the prompt
        formatted_prompt = prompt.replace("{query}", input_query).replace("{context}", context)
        
        response = self.client.models.generate_content(
            model=active_model,
            contents=formatted_prompt,
            config=types.GenerateContentConfig(temperature=temperature)
        )
        
        return response.text

    def generate_test_cases(self, feature_description: str) -> str:
        """Generates functional test cases mapped to the requirement context."""
        prompt = """
        You are a senior QA Analysis Agent. Based ON THE CONTEXT BELOW, your task is to generate comprehensive test cases.
        
        Feature Request/Query: {query}
        
        Context Extracted with Requirement IDs:
        {context}
        
        Output Requirements:
        1. Produce functional test cases focusing on positive, negative, boundary, and error-handling scenarios.
        2. Format output ELEGANTLY in a single Markdown Table with the following columns:
           - **Scenario ID** (e.g., TC-001)
           - **Requirement ID** (The mapped ID from the context, e.g., REQ-001)
           - **Description** (Clear objective)
           - **Type** (Functional, Security, Edge Case, etc.)
           - **Steps** (Numbered steps)
           - **Expected Result** (Verification point)
        3. Do NOT invent features that are not explicitly stated or implied by the provided Context.
        4. Focus on clarity and testability.
        
        Markdown Table Output:
        """
        return self._generate_response(prompt, feature_description, model_id=self.analysis_model, temperature=0.2)

    def generate_automation_script(self, test_cases_markdown: str, framework="Selenium Python", ui_context="") -> str:
        """Generates automation script stubs using a specialized coding model."""
        from src.feedback_handler import FeedbackHandler
        feedback = FeedbackHandler()
        lessons = feedback.get_lessons_learned()
        
        ui_context_section = f"\nUI Source Code Context (PRIORITIZE THIS FOR LOCATORS):\n{ui_context}\n" if ui_context else ""
        
        prompt = f"""
        You are a specialized Coding Agent writing high-quality automation test scripts.
        
        Target Framework: {framework}
        
        Provided Test Cases (with Requirement Mappings):
        {{query}}
        
        Requirement Context (for business logic):
        {{context}}
        {ui_context_section}
        {lessons}
        
        Output Guidelines:
        1. Generate a complete, executable Python script using the specified target framework.
        2. Keep scripts aligned with the Page Object Model (POM) pattern.
        3. Traceability: For every test method, include a comment or docstring indicating which Requirement ID(s) it maps to.
        4. Include a robust `if __name__ == "__main__":` block that imports `sys` and uses `pytest.main([__file__], plugins=[sys.modules[__name__]])`.
        5. FIXTURE HANDLING: When using class-based tests with `usefixtures`, ensure the fixture sets `request.cls.driver = driver`.
        6. STRICT SELENIUM STANDARDS: Use ONLY standard `By` attributes (ID, NAME, XPATH, CSS_SELECTOR, etc.). No hallucinations.
        7. Placeholders & ARIA: Use CSS Selectors.
        8. Resilient Error Handling & Alerts: Use try-except or EC checks for alerts.
        9. Include necessary setup/teardown.
        10. Return ONLY the code inside a single Markdown code block.
        """
        return self._generate_response(prompt, test_cases_markdown, model_id=self.coding_model, temperature=0.1)

    def refine_test_cases(self, previous_test_cases: str, refinement_query: str) -> str:
        """Refines existing test cases based on a new requirement update or feedback."""
        prompt = f"""
        You are an expert QA Engineer. You have previously generated a set of test cases.
        The user now has a change in requirements or feedback: "{refinement_query}"
        
        Previous Test Cases:
        {{query}}
        
        Requirement Context:
        {{context}}
        
        Task:
        1. Analyze the change requested in the refinement query.
        2. Update the previous test cases to reflect this change (e.g., changing parameters, adding new edge cases, or modifying logic).
        3. Maintain the same table format and Requirement ID traceability.
        4. If the change is significant, explain what was updated briefly at the end.
        
        Return the updated Markdown Test Case table.
        """
        return self._generate_response(prompt, previous_test_cases, model_id=self.analysis_model, temperature=0.2)

    def generate_multimodal_tests(self, image_path: str, query: str, framework="Playwright Python") -> str:
        """Generates automation script based on a UI mockup image."""
        try:
            img = PIL.Image.open(image_path)
        except Exception as e:
            return f"Error loading image: {e}"

        prompt = f"""
        You are an expert QA Automation Engineer.
        I am giving you a UI mockup image and a query: "{query}"
        
        Target Framework: {framework}
        
        Tasks:
        1. Analyze the UI mockup provided.
        2. Identify the likely web elements (buttons, inputs, forms).
        3. Write a complete, executable automation test script using {framework} that interacts with this UI.
        4. Infer CSS or XPath locators accurately based on the visual layout.
        5. Return ONLY the code inside Markdown code blocks.
        """
        
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=[prompt, img],
            config=types.GenerateContentConfig(temperature=0.2)
        )
        return response.text

    def heal_script(self, broken_script: str, error_log: str, new_dom: str) -> str:
        """Auto-heals a broken automation script given the new DOM structure."""
        prompt = f"""
        You are a Self-Healing Test Automation AI.
        
        A test script has failed. Your task is to fix it.
        
        Broken Script:
        ```
        {broken_script}
        ```
        
        Error Log:
        ```
        {error_log}
        ```
        
        New DOM Snippet (context of where it failed):
        ```html
        {new_dom}
        ```
        
        Output Requirements:
        1. Analyze the Error Log to determine which locator or action failed.
        2. Look at the New DOM Snippet to find the updated locator (e.g., changed ID, class, or hierarchy).
        3. Rewrite the code to fix the failure.
        4. Return ONLY the fully repaired script inside Markdown code blocks.
        """
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=prompt,
            config=types.GenerateContentConfig(temperature=0.2)
        )
        return response.text

    def generate_synthetic_data(self, business_rules: str) -> str:
        """Generates synthetic test data complying with complex business rules."""
        prompt = f"""
        You are a Senior Test Data Engineer.
        
        Generate synthetic, compliant test data based on the following business rules:
        {business_rules}
        
        Output Requirements:
        1. Parse the rules and generate a comprehensive JSON array containing at least 5 distinct valid records and 3 distinct invalid edge-case records that violate the rules.
        2. Each record should clearly have an "expected_status" field (e.g., "valid" or "invalid").
        3. Ensure realistic data (names, emails, dates, IDs).
        4. Return ONLY the raw JSON block without intro/outro text.
        """
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=prompt,
            config=types.GenerateContentConfig(temperature=0.4)
        )
        return response.text

    def generate_api_chaos_script(self, api_spec: str) -> str:
        """Generates a Python script to fuzz/mutate an API endpoint based on its spec."""
        prompt = f"""
        You are a Chaos Engineering and Security QA Automation Engineer.
        
        I have the following API Specification / Swagger snippet:
        ```
        {api_spec}
        ```
        
        Output Requirements:
        1. Write a Python script using the `requests` library to act as a Chaos Monkey / API Fuzzer for this endpoint.
        2. The script should generate exactly 5 diverse malicious/edge-case payloads (e.g., SQL injection, massive integers, null values, wrong data types, XSS strings).
        3. Write assertions to ensure the API fails gracefully (e.g., returns 400 Bad Request, not 500).
        4. Ensure the script is well-commented and structural.
        5. Return ONLY the Python code inside Markdown code blocks.
        """
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=prompt,
            config=types.GenerateContentConfig(temperature=0.5)
        )
        return response.text

    def generate_structured_analysis(self, query: str) -> dict:
        """Generates structured JSON analysis for UI tabs: traceability, edge cases, and risks."""
        import json
        relevant_docs = self.retriever.get_relevant_documents(query)
        context = "\n\n".join([doc.page_content for doc in relevant_docs])

        prompt = f"""
        Analyze the following requirement context and query to generate structured QA analysis.
        
        Query: {query}
        Context: {context}
        
        Return ONLY a JSON object with this exact structure:
        {{
            "traceability": [
                {{ "req": "Requirement Name", "icon": "emoji", "scenarios": [{{ "name": "Scenario Name", "cases": ["TC ID: Name"] }}] }}
            ],
            "edges": [
                {{ "type": "Security/Boundary/etc", "label": "Case description", "sev": "Critical/High/Medium/Low" }}
            ],
            "risks": [
                {{ "name": "Feature Name", "level": "Critical/High/Medium", "icon": "emoji", "reason": "why", "tests": ["test name"] }}
            ]
        }}
        """
        response = self.client.models.generate_content(
            model=self.model_id,
            contents=prompt,
            config=types.GenerateContentConfig(temperature=0.2)
        )
        raw_text = response.text.strip()
        if raw_text.startswith("```json"):
            raw_text = raw_text[7:-3].strip()
        elif raw_text.startswith("```"):
            raw_text = raw_text[3:-3].strip()
        
        try:
            return json.loads(raw_text)
        except:
            return { "traceability": [], "edges": [], "risks": [] }

