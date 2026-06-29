import os
import re

# Same map
COLOR_MAP = {
    '#000': 'black',
    '#000000': 'black',
    '#00B894': 'success',
    '#00E096': 'green_400',
    '#081041': 'borderPrimary',
    '#0B040F': 'gray_900_alt',
    '#0B0F1A': 'baground',
    '#0F172A': 'slate_900',
    '#111111': 'gray_950',
    '#111827': 'gray_900',
    '#18D783': 'green_500',
    '#1A2036': 'slate_800',
    '#1E293B': 'slate_800_alt',
    '#1E5EFF': 'buttonColor',
    '#1F2937': 'gray_800',
    '#202020': 'gray_900_light',
    '#2146D0': 'blue_700',
    '#23262F': 'gray_850',
    '#2563EB': 'blue_600',
    '#2563FF': 'blue_500',
    '#2D3436': 'textPrimary',
    '#2ECC71': 'green_600',
    '#2F4858': 'slate_700',
    '#2F63FF': 'blue_500_alt',
    '#303247': 'slate_700_alt',
    '#333333': 'gray_800_alt',
    '#333842': 'gray_750',
    '#334155': 'slate_600',
    '#3479F6': 'blue_500_light',
    '#3867FF': 'blue_500_light2',
    '#39D353': 'green_500_alt',
    '#3A3A3A': 'gray_700',
    '#3B6CFF': 'blue_500_light3',
    '#4285F4': 'googleBlue',
    '#4B5062': 'slate_600_alt',
    '#4F46E5': 'indigo_600',
    '#5278FF': 'blue_400',
    '#527BFF': 'blue_400_alt',
    '#5B5FEF': 'indigo_500',
    '#627EEA': 'ethereumBlue',
    '#636E72': 'textSecondary',
    '#64748B': 'slate_500',
    '#6B7280': 'gray_500',
    '#6F767E': 'gray_500_alt',
    '#777': 'gray_500_short',
    '#8A8A8A': 'gray_450',
    '#8B93A7': 'slate_400',
    '#8F94A7': 'slate_400_alt',
    '#94A3B8': 'slate_400_light',
    '#9CA3AF': 'gray_400',
    '#9DA3B5': 'slate_400_lighter',
    '#9FA4B6': 'slate_400_lighter2',
    '#A0A8B5': 'slate_400_lighter3',
    '#A5A5A5': 'gray',
    '#A7A7A8': 'placeholderText',
    '#AEB2C2': 'slate_300',
    '#B2BEC3': 'textLight',
    '#B8B8B8': 'gray_300',
    '#CBD5E1': 'slate_200',
    '#D8D8D8': 'gray_250',
    '#DFE6E9': 'border',
    '#E2E8F0': 'slate_100',
    '#E5E5EA': 'gray_200',
    '#E5E7EB': 'gray_200_alt',
    '#E74C3C': 'red_500',
    '#E8EAF0': 'slate_100_alt',
    '#E8ECF4': 'slate_100_lighter',
    '#EAF0F7': 'slate_50',
    '#EEF1F6': 'slate_50_alt',
    '#EEF3FF': 'blue_50',
    '#EEF4FF': 'blue_50_alt',
    '#F1F5F9': 'slate_50_light',
    '#f3F6FF': 'background',
    '#F5E9D2': 'orange_50',
    '#F7931A': 'bitcoinOrange',
    '#F7F8F8': 'borderColor',
    '#F8FAFC': 'slate_50_lightest',
    '#FF3B30': 'red_600',
    '#FF4D5E': 'red_500_alt',
    '#FF6584': 'secondary',
    '#FF9500': 'orange_500',
    '#fff': 'white',
    '#FFFFFF': 'white'
}

# Normalize map to upper case for regex matching
COLOR_MAP_UPPER = {k.upper(): v for k, v in COLOR_MAP.items()}

def get_relative_path(from_dir, to_dir):
    rel = os.path.relpath(to_dir, from_dir)
    if not rel.startswith('.'):
        rel = './' + rel
    return rel

def refactor_colors_in_file(filepath):
    # skip colors.ts itself
    if "colors.ts" in filepath:
        return
        
    with open(filepath, 'r') as f:
        content = f.read()

    # Regex to find hex colors wrapped in single or double quotes
    # e.g. '#FF3B30' or "#1E293B"
    # Capture the quote and the hex
    pattern = r"(['\"])(#[0-9a-fA-F]{3,6})\1"
    
    modified_content = content
    replaced = False

    def replacer(match):
        nonlocal replaced
        hex_val = match.group(2).upper()
        if hex_val in COLOR_MAP_UPPER:
            replaced = True
            return f"color.{COLOR_MAP_UPPER[hex_val]}"
        return match.group(0) # Unchanged if not in map

    modified_content = re.sub(pattern, replacer, content)

    if replaced:
        # Add import if missing
        if "import { color }" not in modified_content and "import {color}" not in modified_content:
            file_dir = os.path.dirname(filepath)
            colors_dir = os.path.join(os.getcwd(), "src", "theme")
            rel_path = get_relative_path(file_dir, colors_dir)
            import_statement = f"import {{ color }} from '{rel_path}/colors';\n"
            
            # Find the last import
            last_import_idx = modified_content.rfind("import ")
            if last_import_idx != -1:
                end_of_line = modified_content.find("\n", last_import_idx)
                modified_content = modified_content[:end_of_line+1] + import_statement + modified_content[end_of_line+1:]
            else:
                modified_content = import_statement + modified_content

        with open(filepath, 'w') as f:
            f.write(modified_content)
        print(f"Refactored {filepath}")

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.ts') or file.endswith('.tsx'):
            refactor_colors_in_file(os.path.join(root, file))

print("Done refactoring colors.")
