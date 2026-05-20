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

def verify_password(stored_password, provided_password):
    import hashlib
    if ":" not in stored_password:
        return False
    hashed, salt = stored_password.split(":")
    new_hash = hashlib.sha256(salt.encode() + provided_password.encode()).hexdigest()
    return new_hash == hashed

def main():
    print("Content-Type: application/json\n")
    
    form_data = get_form_data()
    email = form_data.get("email")
    password = form_data.get("password")
    typed_name = form_data.get("name", "Student")
    
    users_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "users.txt")
    
    if not email or not password:
        print(json.dumps({"status": "error", "message": "Missing credentials"}))
        return

    valid = False
    db_name = typed_name
    db_subject = "General"
    
    if os.path.exists(users_file):
        with open(users_file, "r", encoding="utf-8") as f:
            for line in f:
                parts = line.strip().split(",")
                if len(parts) >= 2:
                    d_email = parts[0]
                    d_pass = parts[1]
                    d_name = parts[2] if len(parts) >= 3 else typed_name
                    d_subject = parts[3] if len(parts) >= 4 else "General"
                    
                    if d_email == email and verify_password(d_pass, password):
                        valid = True
                        db_name = d_name
                        db_subject = d_subject
                        break
    
    if valid:
        print(json.dumps({"status": "success", "message": "Login successful", "name": db_name, "email": email, "subject": db_subject}))
    else:
        print(json.dumps({"status": "error", "message": "Invalid credentials"}))

if __name__ == "__main__":
    main()
