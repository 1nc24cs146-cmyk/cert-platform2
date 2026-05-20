import glob

old_email = "nitinkumar@engineering.edu"
new_email = "nitinkumarnitin3767@gmail.com"

files = glob.glob("*.html")
for file in files:
    with open(file, "r", encoding="utf-8") as f:
        content = f.read()
    
    if old_email in content:
        content = content.replace(old_email, new_email)
        with open(file, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated email in {file}")
    else:
        print(f"Skipped {file} (email not found)")
