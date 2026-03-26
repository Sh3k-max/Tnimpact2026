import os
import json
from datetime import datetime

class FeedbackHandler:
    def __init__(self, feedback_file="data/feedback/failure_log.json"):
        self.feedback_file = feedback_file
        os.makedirs(os.path.dirname(self.feedback_file), exist_ok=True)
        if not os.path.exists(self.feedback_file):
            with open(self.feedback_file, "w") as f:
                json.dump([], f)

    def log_failure(self, error_type, message, context=""):
        """Logs a failure to be used for future AI generation cycles."""
        with open(self.feedback_file, "r") as f:
            log = json.load(f)
        
        log.append({
            "timestamp": datetime.now().isoformat(),
            "type": error_type,
            "message": message,
            "context": context
        })
        
        # Keep only the last 50 entries
        log = log[-50:]
        
        with open(self.feedback_file, "w") as f:
            json.dump(log, f, indent=2)

    def get_lessons_learned(self):
        """Returns a summarized string of past failures to improve generation."""
        if not os.path.exists(self.feedback_file):
            return ""
            
        with open(self.feedback_file, "r") as f:
            log = json.load(f)
            
        if not log:
            return ""
            
        lessons = "\n".join([f"- Prevent {entry['type']}: {entry['message']}" for entry in log[-5:]])
        return f"\nLessons from previous CI failures:\n{lessons}\n"
