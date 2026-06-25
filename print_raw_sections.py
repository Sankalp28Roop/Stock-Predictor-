with open("raw_prompt.txt", "r", encoding="utf-8") as f:
    text = f.read()

print("Length of text:", len(text))
# Let's print some substrings to see what headers exist in raw_prompt.txt
import re
print("Matches of 'Trending' or 'New' or 'Volatile':")
for m in re.finditer(r'(Trending|New|Volatile)', text, re.IGNORECASE):
    start = max(0, m.start() - 30)
    end = min(len(text), m.end() + 100)
    print(f"Match '{m.group(0)}' at {m.start()}: {text[start:end].replace(chr(10), ' ')}")
