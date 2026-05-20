#!/usr/bin/env python3
import cgi
import cgitb
import json
import random
import os

cgitb.enable()

print("Content-Type: application/json\n")

form = cgi.FieldStorage()
email = form.getvalue('email')

if not email:
    print(json.dumps({"status": "error", "message": "Email is required"}))
    exit()

exists = False
try:
    with open("../users.txt", "r") as f:
        for line in f:
            parts = line.strip().split(",")
            if parts and parts[0] == email:
                exists = True
                break
except FileNotFoundError:
    pass

if not exists:
    print(json.dumps({"status": "error", "message": "Email not registered."}))
else:
    otp = random.randint(100000, 999999)
    try:
        with open("../otp_db.txt", "a") as otp_f:
            otp_f.write(f"{email},{otp}\n")
        print(json.dumps({"status": "success", "message": "OTP sent successfully!", "mock_otp": str(otp)}))
    except Exception as e:
        print(json.dumps({"status": "error", "message": "Database error"}))
