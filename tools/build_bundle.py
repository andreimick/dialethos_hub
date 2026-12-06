"""Gera dist/dialethos-hub.bundle.html (arquivo único) a partir de index.html.
Uso: python3 tools/build_bundle.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
css = lambda m: '<style>\n' + (root / m.group(1)).read_text(encoding='utf-8') + '</style>'
js = lambda m: '<script>\n' + (root / m.group(1)).read_text(encoding='utf-8').replace('</script>', '<\\/script>') + '</script>'
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
out = root / 'dist' / 'dialethos-hub.bundle.html'
out.write_text(html, encoding='utf-8')
print('OK ->', out, len(html) // 1024, 'KB')
