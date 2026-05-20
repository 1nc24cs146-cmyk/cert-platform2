import os
import sys
import json
import urllib.parse

def get_form_data():
    try:
        content_length = int(os.environ.get('CONTENT_LENGTH', 0))
        if content_length > 0:
            if hasattr(sys.stdin, 'buffer'):
                body = sys.stdin.buffer.read(content_length).decode('utf-8', errors='replace')
            else:
                body = sys.stdin.read(content_length)
            params = urllib.parse.parse_qs(body)
            return {k: v[0] for k, v in params.items()}
    except: pass
    return {}

def main():
    print("Content-Type: application/json\n")
    
    form_data = get_form_data()
    email = form_data.get("email")
    password = form_data.get("password")
    
    # Updated admin credentials as per user request
    if email == "admin@123.com" and password == "admin@123":
        print(json.dumps({"status": "success", "message": "Admin login successful"}))
    elif email == "admin2123.com" and password == "admin@123":
        print(json.dumps({"status": "success", "message": "Admin login successful"}))
    else:
        print(json.dumps({"status": "error", "message": "Invalid admin credentials"}))

if __name__ == "__main__":
    main()
