import sys, re

sys.stdout.reconfigure(encoding='utf-8')

with open('assets/figma_data_decompressed.bin', 'rb') as f:
    raw = f.read()

# Let's find all chunks that look like text layers
pattern = re.compile(rb'[\x20-\x7E\xC2\xA0-\xC3\xBF]{3,}')
matches = pattern.findall(raw)
seen = set()
for m in matches:
    try:
        txt = m.decode('utf-8').strip()
        if len(txt) > 2 and txt not in seen and not txt.startswith('/') and not txt.startswith('http') and not txt.startswith('figma.'):
            seen.add(txt)
            # Filter out random binary artifacts (where ratio of printable letters is high)
            alpha_count = sum(1 for c in txt if c.isalpha() or c in 'áéíóúâêîôûãõçÁÉÍÓÚÂÊÎÔÛÃÕÇ')
            if alpha_count / max(len(txt), 1) > 0.6:
                print(txt)
    except:
        pass
