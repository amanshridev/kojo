import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            # Fix JSX prop assignment:  propName=color.xyz -> propName={color.xyz}
            # Only if it matches \w=color.\w+
            pattern = r"(\w+)=color\.([A-Za-z0-9_]+)"
            modified = re.sub(pattern, r"\1={color.\2}", content)

            if modified != content:
                with open(filepath, 'w') as f:
                    f.write(modified)
                print(f"Fixed JSX props in {filepath}")
print("Done fixing JSX.")
