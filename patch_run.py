import os

with open('main.py', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('from fastapi import FastAPI, HTTPException', 'from fastapi import FastAPI, HTTPException\nfrom fastapi.staticfiles import StaticFiles\nfrom fastapi.responses import FileResponse')
content = content.replace('uvicorn.run("main:app",', 'uvicorn.run("run:app",')

mount_code = """
# Static files - must be added after all API routes
@app.get("/")
def read_index():
    return FileResponse('index.html')

app.mount("/", StaticFiles(directory=".", html=True), name="static")
"""

content = content.replace('if __name__ == "__main__":', mount_code + '\nif __name__ == "__main__":')

with open('run.py', 'w', encoding='utf-8') as f:
    f.write(content)

print("Created run.py")
