import re

with open("raw_prompt.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Let's find all instances of number followed by symbol, then name, then details
# e.g.:
# 1SOL
# Solana
# $ 80.58-2.12%$ 46.62B$ 4.90B
# Or:
# 181
# MNT
# Mantle
# -5.16%-3.34%3.28%$ 2.08B$ 127.30M

# Let's just print lines from 300 to 600
lines = text.split("\n")
print(f"Total lines: {len(lines)}")
for idx in range(300, min(630, len(lines))):
    print(f"Line {idx+1}: {repr(lines[idx])}")
