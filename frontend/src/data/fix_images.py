import urllib.request
import urllib.parse
import re
import time
import sys
import os

def search_unsplash_id(query):
    url = 'https://html.duckduckgo.com/html/?q=' + urllib.parse.quote(f'site:unsplash.com "photo" {query}')
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        html = urllib.request.urlopen(req, timeout=5).read().decode('utf-8')
        # looking for https://unsplash.com/photos/xxxx
        matches = re.findall(r'unsplash\.com/photos/[a-zA-Z0-9\-]+-([a-zA-Z0-9]{11})', html)
        if matches:
            return matches[0]
        matches2 = re.findall(r'unsplash\.com/photos/([a-zA-Z0-9]{11})', html)
        if matches2:
            return matches2[0]
            
        # Try finding image urls
        matches3 = re.findall(r'images\.unsplash\.com/photo-([a-zA-Z0-9\-]+)\?', html)
        if matches3:
            return matches3[0]
            
    except Exception as e:
        print(f"Error for {query}: {e}")
    return None

food_file = r'c:\Users\aldos\Downloads\HLDP-Pro\frontend\src\data\foodData.js'

with open(food_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if 'name: "' in line and 'image: "' in line:
        name_match = re.search(r'name: "([^"]+)"', line)
        if name_match:
            food_name = name_match.group(1)
            print(f"Searching for: {food_name}")
            uid = search_unsplash_id(f"{food_name} food")
            time.sleep(1) # Be nice to DDG
            if not uid:
                uid = search_unsplash_id(f"{food_name}")
                time.sleep(1)
            
            if uid:
                print(f"Found id for {food_name}: {uid}")
                # replace image
                new_image = f'https://images.unsplash.com/photo-{uid}?auto=format&fit=crop&w=600&q=80'
                line = re.sub(r'image: "[^"]+"', f'image: "{new_image}"', line)
            else:
                print(f"Could not find for {food_name}")
                # Ensure params at least
                img_match = re.search(r'image: "([^"]+)"', line)
                if img_match:
                    old_img = img_match.group(1).split('?')[0]
                    new_img = f"{old_img}?auto=format&fit=crop&w=600&q=80"
                    line = re.sub(r'image: "[^"]+"', f'image: "{new_img}"', line)
    new_lines.append(line)

with open(food_file, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
print("Done!")
