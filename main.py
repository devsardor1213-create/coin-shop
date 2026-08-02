from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import datetime
from typing import Optional, List

app = FastAPI()

# Frontend bilan ulanish uchun CORS (Cross-Origin Resource Sharing) ga ruxsat berish
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = "database.db"

def init_db():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    # Users
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            group_name TEXT,
            teacher_name TEXT,
            login TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL,
            coins INTEGER DEFAULT 0
        )
    ''')
    # Groups
    c.execute('''
        CREATE TABLE IF NOT EXISTS groups (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            teacher_name TEXT NOT NULL
        )
    ''')
    # Products
    c.execute('''
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            img TEXT NOT NULL
        )
    ''')
    # Orders
    c.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            price INTEGER NOT NULL,
            status TEXT NOT NULL,
            date TEXT NOT NULL
        )
    ''')
    
    # Boshlang'ich ma'lumotlarni qo'shish (faqatgina agar bo'sh bo'lsa)
    c.execute("SELECT COUNT(*) FROM users")
    if c.fetchone()[0] == 0:
        c.execute("INSERT INTO users (name, login, password, role, coins) VALUES ('Admin Administrator', 'admin', 'admin123', 'admin', 0)")

        
    conn.commit()
    conn.close()

init_db()

def dict_factory(cursor, row):
    d = {}
    for idx, col in enumerate(cursor.description):
        d[col[0]] = row[idx]
    return d

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = dict_factory
    return conn

# Modellar
class LoginData(BaseModel):
    login: str
    password: str

class UserData(BaseModel):
    name: str
    login: str
    password: str
    role: str
    group_name: Optional[str] = None
    teacher_name: Optional[str] = None
    coins: Optional[int] = 0

class GroupData(BaseModel):
    name: str
    teacher_name: str

class ProductData(BaseModel):
    name: str
    price: int
    img: str

class OrderData(BaseModel):
    student_id: int
    product_id: int
    price: int

class CoinData(BaseModel):
    amount: int

# API Yo'nalishlari
@app.post("/api/login")
def login(data: LoginData):
    db = get_db()
    user = db.execute("SELECT * FROM users WHERE login = ? AND password = ?", (data.login, data.password)).fetchone()
    db.close()
    if user:
        return user
    raise HTTPException(status_code=401, detail="Login yoki parol noto'g'ri")

@app.get("/api/users")
def get_users():
    db = get_db()
    users = db.execute("SELECT * FROM users").fetchall()
    db.close()
    return users

@app.post("/api/users")
def create_user(data: UserData):
    db = get_db()
    try:
        cur = db.execute(
            "INSERT INTO users (name, group_name, teacher_name, login, password, role, coins) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (data.name, data.group_name, data.teacher_name, data.login, data.password, data.role, data.coins)
        )
        db.commit()
        return {"success": True, "id": cur.lastrowid}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        db.close()

@app.put("/api/users/{user_id}")
def update_user(user_id: int, data: UserData):
    db = get_db()
    db.execute(
        "UPDATE users SET name=?, group_name=?, teacher_name=?, login=?, password=?, role=? WHERE id=?",
        (data.name, data.group_name, data.teacher_name, data.login, data.password, data.role, user_id)
    )
    db.commit()
    db.close()
    return {"success": True}

@app.delete("/api/users/{user_id}")
def delete_user(user_id: int):
    db = get_db()
    db.execute("DELETE FROM users WHERE id=?", (user_id,))
    db.commit()
    db.close()
    return {"success": True}

@app.post("/api/users/{user_id}/give-coin")
def give_coin(user_id: int, data: CoinData):
    db = get_db()
    user = db.execute("SELECT coins FROM users WHERE id=?", (user_id,)).fetchone()
    if not user:
        raise HTTPException(status_code=404, detail="O'quvchi topilmadi")
    new_coins = user['coins'] + data.amount
    db.execute("UPDATE users SET coins=? WHERE id=?", (new_coins, user_id))
    db.commit()
    db.close()
    return {"success": True, "new_coins": new_coins}

@app.get("/api/groups")
def get_groups():
    db = get_db()
    groups = db.execute("SELECT * FROM groups").fetchall()
    db.close()
    return groups

@app.post("/api/groups")
def create_group(data: GroupData):
    db = get_db()
    cur = db.execute("INSERT INTO groups (name, teacher_name) VALUES (?, ?)", (data.name, data.teacher_name))
    db.commit()
    db.close()
    return {"success": True, "id": cur.lastrowid}

@app.delete("/api/groups/{group_id}")
def delete_group(group_id: int):
    db = get_db()
    db.execute("DELETE FROM groups WHERE id=?", (group_id,))
    db.commit()
    db.close()
    return {"success": True}

@app.get("/api/products")
def get_products():
    db = get_db()
    products = db.execute("SELECT * FROM products").fetchall()
    db.close()
    return products

@app.post("/api/products")
def create_product(data: ProductData):
    db = get_db()
    cur = db.execute("INSERT INTO products (name, price, img) VALUES (?, ?, ?)", (data.name, data.price, data.img))
    db.commit()
    db.close()
    return {"success": True, "id": cur.lastrowid}

@app.delete("/api/products/{product_id}")
def delete_product(product_id: int):
    db = get_db()
    db.execute("DELETE FROM products WHERE id=?", (product_id,))
    db.commit()
    db.close()
    return {"success": True}

@app.get("/api/orders")
def get_orders():
    db = get_db()
    orders = db.execute('''
        SELECT orders.*, users.name as studentName, products.name as productName 
        FROM orders
        JOIN users ON orders.student_id = users.id
        JOIN products ON orders.product_id = products.id
        ORDER BY orders.id DESC
    ''').fetchall()
    db.close()
    return orders

@app.post("/api/orders")
def create_order(data: OrderData):
    db = get_db()
    user = db.execute("SELECT coins FROM users WHERE id=?", (data.student_id,)).fetchone()
    if user['coins'] < data.price:
        raise HTTPException(status_code=400, detail="Mablag' yetarli emas")
    
    # Minus coins
    db.execute("UPDATE users SET coins = coins - ? WHERE id=?", (data.price, data.student_id))
    
    date_str = datetime.datetime.now().strftime("%d.%m.%Y, %H:%M")
    cur = db.execute(
        "INSERT INTO orders (student_id, product_id, price, status, date) VALUES (?, ?, ?, ?, ?)",
        (data.student_id, data.product_id, data.price, 'pending', date_str)
    )
    db.commit()
    db.close()
    return {"success": True}

class OrderStatus(BaseModel):
    status: str

@app.put("/api/orders/{order_id}")
def update_order_status(order_id: int, data: OrderStatus):
    db = get_db()
    order = db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone()
    if not order:
        raise HTTPException(status_code=404, detail="Ariza topilmadi")
    
    if data.status == 'rejected' and order['status'] != 'rejected':
        # Qaytarib berish coins
        db.execute("UPDATE users SET coins = coins + ? WHERE id=?", (order['price'], order['student_id']))
        
    db.execute("UPDATE orders SET status=? WHERE id=?", (data.status, order_id))
    db.commit()
    db.close()
    return {"success": True}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
