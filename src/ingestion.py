import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from src.config import config

def load_documents(path: str):
    """Loads documents from a given directory or single file."""
    documents = []
    
    if not os.path.exists(path):
        print(f"Warning: Path {path} does not exist.")
        return documents

    # Lazy imports
    from langchain_community.document_loaders import PyPDFLoader, TextLoader, Docx2txtLoader

    if os.path.isfile(path):
        files_to_load = [path]
    else:
        files_to_load = [os.path.join(path, f) for f in os.listdir(path)]

    for file_path in files_to_load:
        filename = os.path.basename(file_path)
        try:
            if filename.endswith(".pdf"):
                loader = PyPDFLoader(file_path)
                documents.extend(loader.load())
            elif filename.endswith(".txt"):
                loader = TextLoader(file_path, encoding='utf-8')
                documents.extend(loader.load())
            elif filename.endswith(".docx"):
                loader = Docx2txtLoader(file_path)
                documents.extend(loader.load())
            elif os.path.isdir(file_path):
                continue # Skip subdirectories
            else:
                 print(f"Skipping unsupported file type: {filename}")
        except Exception as e:
            print(f"Error loading {file_path}: {e}")
            
    return documents

def split_documents(documents):
    """Splits documents into smaller chunks for RAG and injects Requirement IDs."""
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.chunk_size,
        chunk_overlap=config.chunk_overlap,
        separators=["\n\n", "\n", "(?<=\. )", " ", ""]
    )
    chunks = text_splitter.split_documents(documents)
    
    # RTM Injection: Ensure every chunk has a requirement_id for traceability
    for i, chunk in enumerate(chunks):
        # Extract ID if present (e.g., REQ-001 or Feature 1)
        import re
        content = chunk.page_content
        id_match = re.search(r'(REQ-\d+|Feature\s+\d+|[A-Z]+-\d+)', content)
        
        if id_match:
            chunk.metadata["requirement_id"] = id_match.group(1)
        else:
            # Generate a stable ID based on source and index
            source = os.path.basename(chunk.metadata.get("source", "UNKNOWN"))
            chunk.metadata["requirement_id"] = f"AUTO-{source}-{i+1}"
            
    return chunks
