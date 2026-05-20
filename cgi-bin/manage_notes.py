#!/usr/bin/env python3
import sys
import os
import json
import cgi
import time
import traceback

def main():
    # Force binary mode for Windows
    if sys.platform == "win32":
        import msvcrt
        msvcrt.setmode(sys.stdin.fileno(), os.O_BINARY)

    print("Content-Type: application/json\n")
    
    method = os.environ.get("REQUEST_METHOD", "GET")
    
    # Path Setup
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    upload_dir = os.path.join(project_root, "uploads")
    notes_file = os.path.join(project_root, "notes.txt")

    if method == "POST":
        try:
            # Ensure upload dir exists with absolute path
            if not os.path.exists(upload_dir):
                os.makedirs(upload_dir, exist_ok=True)
            
            # Robust FieldStorage initialization
            fp = sys.stdin.buffer if hasattr(sys.stdin, 'buffer') else sys.stdin
            form = cgi.FieldStorage(
                fp=fp,
                environ=os.environ,
                keep_blank_values=True
            )
            
            title = form.getvalue("title")
            
            # Look for the file in the form
            file_field = None
            if "file" in form:
                file_field = form["file"]
            
            if title and file_field is not None and getattr(file_field, 'filename', None):
                # Sanitize filename
                original_filename = file_field.filename
                safe_name = "".join(c for c in original_filename if c.isalnum() or c in "._-").strip()
                if not safe_name: safe_name = "note.pdf"
                
                filename = f"{int(time.time())}_{safe_name}"
                filepath = os.path.join(upload_dir, filename)
                
                # Save binary data carefully
                with open(filepath, 'wb') as f:
                    # Read in chunks to be safe with memory
                    while True:
                        chunk = file_field.file.read(8192)
                        if not chunk:
                            break
                        f.write(chunk)
                
                # Check if file was actually written
                if os.path.exists(filepath) and os.path.getsize(filepath) > 0:
                    # Save entry in notes.txt
                    relative_url = f"uploads/{filename}"
                    with open(notes_file, "a", encoding="utf-8") as f:
                        f.write(f"{title}|{relative_url}\n")
                    
                    print(json.dumps({"status": "success", "message": "File uploaded successfully", "filename": filename}))
                else:
                    print(json.dumps({"status": "error", "message": "File write failed or file is empty"}))
            else:
                msg = "Missing title or file."
                if not title: msg += " Title is empty."
                if not file_field: msg += " File field not found in form."
                elif not getattr(file_field, 'filename', None): msg += " Filename is missing."
                print(json.dumps({"status": "error", "message": msg}))
                
        except Exception as e:
            print(json.dumps({
                "status": "error", 
                "message": f"Server Error: {str(e)}", 
                "trace": traceback.format_exc()
            }))
            
    else: # GET
        notes = []
        if os.path.exists(notes_file):
            try:
                with open(notes_file, "r", encoding="utf-8") as f:
                    for line in f:
                        if "|" in line:
                            parts = line.strip().split("|", 1)
                            if len(parts) == 2:
                                notes.append({"title": parts[0], "url": parts[1]})
            except Exception:
                pass
        print(json.dumps({"status": "success", "notes": notes}))

if __name__ == "__main__":
    main()
