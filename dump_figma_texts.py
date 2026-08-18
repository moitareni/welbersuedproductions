import sys, re

sys.stdout.reconfigure(encoding='utf-8')

with open('assets/figma_data_decompressed.bin', 'rb') as f:
    raw = f.read()

# Let's search for sequences of readable characters
# and print any sentences that contain letters
matches = re.findall(rb'[\x20-\x7E\xC2\xA0-\xC3\xBF]{4,}', raw)
lines = []
for m in matches:
    try:
        t = m.decode('utf-8').strip()
        if len(t) >= 4 and not t.startswith('http') and not t.startswith('/'):
            # check if it has portuguese words or common UI words
            lines.append(t)
    except:
        pass

# Deduplicate preserving order
seen = set()
clean = []
for l in lines:
    if l not in seen:
        seen.add(l)
        clean.append(l)

with open('assets/figma_texts_dump.txt', 'w', encoding='utf-8') as f:
    for c in clean:
        f.write(c + '\n')

print(f"Dumped {len(clean)} text elements to assets/figma_texts_dump.txt")
