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
    name = form_data.get("name")
    email = form_data.get("email")
    message = form_data.get("message")
    
    if not name or not email or not message:
        print(json.dumps({"status": "error", "message": "All fields are required"}))
        return

    feedback_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "feedback.txt")
    
    try:
        with open(feedback_file, "a", encoding="utf-8") as f:
            # Using | as separator to handle commas in messages
            f.write(f"{name}|{email}|{message.replace('|', ' ')}\n")
        
        # Email Notification Logic
        try:
            import smtplib
            from email.mime.text import MIMEText
            
            sender_email = "certengine.notifications@gmail.com"
            receiver_email = "nitinkumarnitin3767@gmail.com"
            
            msg = MIMEText(f"New feedback received from {name} ({email}):\n\n{message}")
            msg['Subject'] = f"New Feedback: {name}"
            msg['From'] = sender_email
            msg['To'] = receiver_email
            
            # Note: This requires a configured SMTP server to function in production.
            # For now, it is implemented as a logic block.
            # with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            #     server.login(sender_email, "YOUR_APP_PASSWORD")
            #     server.send_message(msg)
            
        except Exception as email_err:
            pass # Fail silently for email so the user still gets a success response

        print(json.dumps({"status": "success", "message": "Thank you for your feedback!"}))
    except Exception as e:
        print(json.dumps({"status": "error", "message": f"Could not save feedback: {str(e)}"}))

if __name__ == "__main__":
    main()
