import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# First replace the tailwind script completely so we don't accidentally match it
html = re.sub(r'<script>\s*tailwind\.config.*?<\/script>\s*<style>', 
              '<script>\ntailwind.config = { theme: { extend: { colors: { primary: "rgb(var(--color-primary) / <alpha-value>)", secondary: "rgb(var(--color-secondary) / <alpha-value>)", dark: "rgb(var(--color-dark) / <alpha-value>)", darker: "rgb(var(--color-darker) / <alpha-value>)", card: "rgb(var(--color-card) / <alpha-value>)" } } } }\n</script>\n<style>', 
              html, flags=re.DOTALL)

# Then replace the logic script with app.js
html = re.sub(r'<script>(?!.*tailwind\.config)(.*?)<\/script>\s*<\/body>', 
              '<script src="app.js"></script>\n</body>', 
              html, flags=re.DOTALL)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
