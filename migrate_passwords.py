import os
import hashlib
import uuid

def hash_password(password, salt=None):
    if salt is None:
        salt = uuid.uuid4().hex
    # Hash password with salt
    hashed = hashlib.sha256(salt.encode() + password.encode()).hexdigest()
    return f"{hashed}:{salt}"

users_file = "users.txt"
if not os.path.exists(users_file):
    print("users.txt not found.")
    exit()

new_lines = []
updated_count = 0

with open(users_file, "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line: continue
        
        parts = line.split(",")
        if len(parts) >= 2:
            password = parts[1]
            # Check if already hashed (contains a colon and is 64 chars long)
            if ":" not in password:
                parts[1] = hash_password(password)
                updated_count += 1
            new_lines.append(",".join(parts))

with open(users_file, "w", encoding="utf-8") as f:
    for line in new_lines:
        f.write(line + "\n")

print(f"Migration complete. Hashed {updated_count} passwords.")
