# Прогрес по Python-блоках: python run_all.py
import os
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
here = Path(__file__).parent
print('\n🐍 Python: прогрес\n')
for f in sorted(p for p in here.iterdir() if re.match(r'^\d{2}_.*\.py$', p.name)):
    r = subprocess.run([sys.executable, str(f)], cwd=here, capture_output=True, text=True, encoding='utf-8',
                       env={**os.environ, 'SUMMARY_ONLY': '1', 'PYTHONIOENCODING': 'utf-8'})
    print(r.stdout.strip() if r.returncode == 0 else f'💥 {f.name} — падає, запусти окремо: python {f.name}')
print()
