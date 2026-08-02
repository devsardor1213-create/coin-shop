import sqlite3

conn = sqlite3.connect('database.db')
conn.execute("UPDATE users SET login='sardor', password='parol2007' WHERE role='admin'")
conn.commit()
user = conn.execute("SELECT id, name, login, password, role FROM users WHERE role='admin'").fetchone()
print('Admin yangilandi:', user)
conn.close()
