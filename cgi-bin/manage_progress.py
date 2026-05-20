#!/usr/bin/env python3
import cgi
import json
import os
import sys

# Set up response headers
print("Content-Type: application/json")
print()

# Path to the progress database
PROGRESS_DB = "progress.json"

def get_progress_data():
    if not os.path.exists(PROGRESS_DB):
        return {}
    try:
        with open(PROGRESS_DB, 'r') as f:
            return json.load(f)
    except:
        return {}

def save_progress_data(data):
    with open(PROGRESS_DB, 'w') as f:
        json.dump(data, f, indent=4)

def handle_request():
    form = cgi.FieldStorage()
    action = form.getvalue("action")
    email = form.getvalue("email")

    if not email:
        print(json.dumps({"status": "error", "message": "Email is required"}))
        return

    db = get_progress_data()

    if action == "get":
        user_progress = db.get(email, {})
        print(json.dumps({"status": "success", "progress": user_progress}))
    
    elif action == "save":
        progress_json = form.getvalue("progress")
        if not progress_json:
            print(json.dumps({"status": "error", "message": "Progress data is required"}))
            return
        
        try:
            progress_data = json.loads(progress_json)
            db[email] = progress_data
            save_progress_data(db)
            print(json.dumps({"status": "success", "message": "Progress saved successfully"}))
        except Exception as e:
            print(json.dumps({"status": "error", "message": str(e)}))
    
    else:
        print(json.dumps({"status": "error", "message": "Invalid action"}))

if __name__ == "__main__":
    handle_request()
