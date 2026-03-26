import os
import argparse
from src.ingestion import load_documents, split_documents
from src.retriever import HybridRetriever
from src.generator import TestGenerator

def main():
    parser = argparse.ArgumentParser(description="AI-Powered Test Case & Script Generator")
    parser.add_argument("--input", type=str, required=True, help="Directory containing requirement documents (PDF, TXT, DOCX)")
    parser.add_argument("--output", type=str, default="output", help="Directory to save generated test cases and scripts")
    parser.add_argument("--query", type=str, required=True, help="Feature description to guide test generation")
    parser.add_argument("--framework", type=str, default="Selenium Python", help="Automation framework (e.g., 'Playwright Python', 'Cypress JS')")
    parser.add_argument("--generate-tests", action="store_true", help="Generate functional test scenarios")
    parser.add_argument("--generate-scripts", action="store_true", help="Generate automation test script stubs")

    args = parser.parse_args()

    # Create output directory
    os.makedirs(args.output, exist_ok=True)

    print(f"Loading documents from {args.input}...")
    docs = load_documents(args.input)
    
    if not docs:
        print("No valid documents found. Exiting.")
        return

    print("Splitting documents into chunks...")
    chunks = split_documents(docs)
    print(f"Created {len(chunks)} chunks.")

    print("Building Hybrid Retriever (BM25 + FAISS)...")
    retriever = HybridRetriever(chunks)
    generator = TestGenerator(retriever)

    test_cases = ""

    if args.generate_tests:
        print(f"\nGenerating Test Cases for query: '{args.query}'...")
        test_cases = generator.generate_test_cases(args.query)
        
        tc_file = os.path.join(args.output, "test_cases.md")
        with open(tc_file, "w", encoding="utf-8") as f:
            f.write(test_cases)
        print(f"-> Saved test cases to {tc_file}")

    if args.generate_scripts:
        print(f"\nGenerating {args.framework} Script Stubs...")
        # Fallback if tests weren't generated in this run
        if not test_cases:
            test_cases = generator.generate_test_cases(args.query)
            
        script = generator.generate_automation_script(test_cases, args.framework)
        
        # Cleanup markdown formatting output
        scriptStr = script.replace('```python', '').replace('```', '').strip()
        
        extension = ".py" if "python" in args.framework.lower() else ".js"
        if "java" in args.framework.lower() and "javascript" not in args.framework.lower():
            extension = ".java"
            
        script_file = os.path.join(args.output, f"test_script{extension}")
        with open(script_file, "w", encoding="utf-8") as f:
            f.write(scriptStr)
        print(f"-> Saved test script to {script_file}")

if __name__ == "__main__":
    main()
