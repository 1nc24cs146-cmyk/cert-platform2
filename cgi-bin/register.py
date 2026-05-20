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

def hash_password(password):
    import hashlib
    import uuid
    salt = uuid.uuid4().hex
    hashed = hashlib.sha256(salt.encode() + password.encode()).hexdigest()
    return f"{hashed}:{salt}"

def main():
    print("Content-Type: application/json\n")
    
    form_data = get_form_data()
    name = form_data.get("name")
    email = form_data.get("email")
    password = form_data.get("password")
    
    subject = form_data.get("subject", "General")
    
    if not name or not email or not password:
        print(json.dumps({"status": "error", "message": "All fields are required"}))
        return

    users_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "users.txt")
    
    # Check if user already exists
    if os.path.exists(users_file):
        with open(users_file, "r", encoding="utf-8") as f:
            for line in f:
                if line.startswith(email + ","):
                    print(json.dumps({"status": "error", "message": "Email already registered"}))
                    return

    # Add user with hashed password
    hashed_pass = hash_password(password)
    try:
        with open(users_file, "a", encoding="utf-8") as f:
            f.write(f"{email},{hashed_pass},{name},{subject}\n")
        print(json.dumps({"status": "success", "message": "Registration successful! Please login."}))
    except Exception as e:
        print(json.dumps({"status": "error", "message": f"Could not save user: {str(e)}"}))

if __name__ == "__main__":
    main()
