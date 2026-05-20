import re

files = ['test.html', 'notes_python.html', 'notes_java.html', 'notes_c.html']
pattern = re.compile(r'\s*<script>\s*if\(localStorage\.getItem\(\'studentLoggedIn\'\) !== \'true\'\) {\s*window\.location\.href = \'login\.html\';\s*}\s*</script>')

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = pattern.sub('', content)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Removed auth check from {file}")
