#!/usr/bin/env python3
import os
import json

def main():
    print("Content-Type: application/json\n")
    
    feedbacks = []
    feedback_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "feedback.txt")
    
    if os.path.exists(feedback_file):
        try:
            with open(feedback_file, "r", encoding="utf-8") as f:
                for line in f:
                    parts = line.strip().split("|")
                    if len(parts) >= 3:
                        feedbacks.append({
                            "name": parts[0],
                            "email": parts[1],
                            "message": parts[2]
                        })
        except Exception:
            pass
            
    print(json.dumps({"status": "success", "feedbacks": feedbacks}))

if __name__ == "__main__":
    main()
