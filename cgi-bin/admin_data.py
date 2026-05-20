#!/usr/bin/env python3
import os
import json

def main():
    print("Content-Type: application/json\n")
    
    users = []
    users_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "users.txt")
    
    if os.path.exists(users_file):
        try:
            with open(users_file, "r", encoding="utf-8") as f:
                for line in f:
                    parts = line.strip().split(",")
                    if len(parts) >= 2:
                        email = parts[0]
                        name = parts[2] if len(parts) >= 3 else "Unknown"
                        users.append({"email": email, "name": name})
        except Exception:
            pass
            
    print(json.dumps({"status": "success", "users": users}))

if __name__ == "__main__":
    main()
