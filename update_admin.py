import sqlite3

conn = sqlite3.connect("database.db")
c = conn.cursor()
c.execute("UPDATE users SET login=?, password=? WHERE role='admin'", ("sardor", "2007"))
conn.commit()
row = c.execute("SELECT id, name, login, password, role FROM users WHERE role='admin'").fetchone()
print("Admin yangilandi:", row)
conn.close()
