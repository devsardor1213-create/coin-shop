with open('app.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

new_html = html.replace('<script src="app.js"></script>', f"<script>\n{js_content}\n</script>")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_html)
