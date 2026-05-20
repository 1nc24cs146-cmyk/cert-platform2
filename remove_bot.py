import os
import glob
import re

html_files = glob.glob('*.html')
pattern = re.compile(r'\s*<!-- AI Chatbot.*?</div>\s*</div>\s*</div>', re.DOTALL)

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = pattern.sub('', content)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Removed chatbot from {file}")
