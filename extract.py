with open('app_integrated.js', 'r', encoding='utf-8') as f:
    code = f.read()

start = code.find('function showNotification(')
if start != -1:
    js_code = code[start:]
    
    end = js_code.find('</script>')
    if end != -1:
        js_code = js_code[:end]
    
    api_url = "const API_URL = 'http://localhost:8000/api';\n\n"
    
    with open('app_integrated.js', 'w', encoding='utf-8') as f:
        f.write(api_url + js_code)
    
    print('Successfully extracted JS code!')
else:
    print('Could not find function showNotification')
