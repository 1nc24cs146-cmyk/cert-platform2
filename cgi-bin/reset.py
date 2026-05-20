#!/usr/bin/env python3
import cgi
import cgitb
import json
import os

cgitb.enable()

print("Content-Type: application/json\n")

form = cgi.FieldStorage()
email = form.getvalue('email')
otp = form.getvalue('otp')
newpass = form.getvalue('password')

if not email or not otp or not newpass:
    print(json.dumps({"status": "error", "message": "Missing fields."}))
    exit()

otp_valid = False
try:
    with open("../otp_db.txt", "r") as otp_f:
        for line in otp_f:
            parts = line.strip().split(",")
            if len(parts) >= 2 and parts[0] == email and parts[1] == otp:
                otp_valid = True
                break
except FileNotFoundError:
    pass

if not otp_valid:
    print(json.dumps({"status": "error", "message": "Invalid or expired OTP."}))
    exit()

try:
    lines = []
    with open("../users.txt", "r") as f:
        lines = f.readlines()
    
    with open("../users.txt", "w") as f:
        for line in lines:
            parts = line.strip().split(",")
            if parts and parts[0] == email:
                if len(parts) >= 3:
                    f.write(f"{email},{newpass},{parts[2]}\n")
                else:
                    f.write(f"{email},{newpass}\n")
            else:
                f.write(line)
    
    print(json.dumps({"status": "success", "message": "Password reset successfully! You can now login."}))
except Exception as e:
    print(json.dumps({"status": "error", "message": "Database error."}))
