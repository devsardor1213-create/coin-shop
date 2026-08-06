import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Let's see if we can find the start of the layout and fix it
layout_marker = '<!-- APP LAYOUT -->'

if layout_marker not in html:
    # the replacement removed it. Let's find the end of the login screen
    login_end = html.find('</div>\n </div>\n\n <!DOCTYPE html>')
    if login_end != -1:
        html = html[:login_end+16] + '\n <!-- APP LAYOUT -->\n <div id="app-layout" class="hide min-h-screen flex bg-darker">\n <!-- Sidebar -->\n <aside id="sidebar" class="w-64 glass-card flex flex-col transition-all duration-300 relative z-20">\n <div class="p-6 flex items-center justify-between gap-3">' + html[login_end+16:]

# Let's fix the missing main tag
if '<main class="flex-1 flex flex-col h-screen overflow-hidden relative">' not in html:
    html = html.replace('<header class="h-16 glass flex items-center justify-between px-4 md:px-8 z-10">', '</aside>\n <!-- Main Content -->\n <main class="flex-1 flex flex-col h-screen overflow-hidden relative">\n <header class="h-16 glass flex items-center justify-between px-4 md:px-8 z-10">')

# Let's remove the duplicated doctype and head that was inserted by accident
# The duplicated doctype starts after <div class="p-6 flex items-center justify-between gap-3">
# But wait, my earlier replacement replaced from <!DOCTYPE html> all the way down.
# Let's just fix it properly by using the original index.html if possible.

# Instead of patching this mess, let's read the zip if there is one? No zip.
# What about app_copy.txt?
try:
    with open('app_copy.txt', 'r', encoding='utf-16') as f:
        print("app_copy.txt is utf-16")
        original = f.read()
except:
    try:
        with open('app_copy.txt', 'r', encoding='utf-8') as f:
            print("app_copy.txt is utf-8")
            original = f.read()
    except:
        pass

