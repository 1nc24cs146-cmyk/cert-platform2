import glob
import os

old_footer = """    <footer>
        <div class="dev-info">
            Developer Options | Developed by <span>nitinkumar</span> | Contact: <span>8496843611</span>
        </div>
    </footer>"""

new_footer = """    <footer>
        <div class="dev-info">
            <strong>Developer Options</strong> | Developed by <span>nitinkumar</span> | Role: Full Stack Engineer | Email: <span>nitinkumar@engineering.edu</span> | Contact: <span>+91-8496843611</span> | Version: 1.0.0
        </div>
    </footer>"""

files = glob.glob("*.html")
for file in files:
    with open(file, "r", encoding="utf-8") as f:
        content = f.read()
    
    if old_footer in content:
        content = content.replace(old_footer, new_footer)
        with open(file, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {file}")
    else:
        print(f"Skipped {file} (footer not found)")
