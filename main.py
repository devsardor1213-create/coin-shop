from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import datetime
from typing import Optional, List

app = FastAPI()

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

    # Users jadvali (phone va subject ustunlari bilan)
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            group_name TEXT,
            teacher_name TEXT,
            login TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL,
            coins INTEGER DEFAULT 0,
            phone TEXT DEFAULT '',
            subject TEXT DEFAULT ''
        )
    ''')

    # Mavjud jadvalga phone va subject ustunlarini qo'shish (migration)
    try:
        c.execute("ALTER TABLE users ADD COLUMN phone TEXT DEFAULT ''")
    except:
        pass
    try:
        c.execute("ALTER TABLE users ADD COLUMN subject TEXT DEFAULT ''")
    except:
        pass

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

    # Conditions (Shartlar)
    c.execute('''
        CREATE TABLE IF NOT EXISTS conditions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            amount INTEGER NOT NULL
        )
    ''')

    # Boshlang'ich ma'lumotlar (faqat bo'sh bo'lsa)
    c.execute("SELECT COUNT(*) FROM users")
    if c.fetchone()[0] == 0:
        # Admin
        c.execute("INSERT INTO users (name, login, password, role, coins) VALUES ('Admin Administrator', 'sardor', '2007', 'admin', 0)")

        # O'qituvchilar
        teachers = [
            ('Alisher Usmonov', 'alisher', '123', 'teacher', 'Web Dasturlash'),
            ('Dilshod Rahimjonov', 'dilshod', '123', 'teacher', 'Grafik Dizayn'),
            ('Shohrux Mamatov', 'shohrux', '123', 'teacher', 'Python Back-end'),
            ('Murodjon (Test Ustoz)', 'ali', '123', 'teacher', 'Umumiy')
        ]
        for t in teachers:
            c.execute("INSERT INTO users (name, login, password, role, coins, subject) VALUES (?, ?, ?, ?, 1000, ?)", t)

        # O'quvchilar
        students = [
            ('Ali Valiyev', 'Web Dasturlash', 'Alisher Usmonov', 'ali_stud', '123', 'student', 1450),
            ('Zarina Umarova', 'Grafik Dizayn', 'Dilshod Rahimjonov', 'zari', '123', 'student', 850),
            ('Jasur Karimov', 'Python Back-end', 'Shohrux Mamatov', 'jas', '123', 'student', 2100),
            ('Madina Rustamova', 'Web Dasturlash', 'Alisher Usmonov', 'madina', '123', 'student', 400),
            ('Sardor Bekmurodov', 'Grafik Dizayn', 'Dilshod Rahimjonov', 'sardor', '123', 'student', 4500),
            ('Malika Sobirova', 'Web Dasturlash', 'Alisher Usmonov', 'malika', '123', 'student', 3800),
            ('Rustam Qodirov', 'Python Back-end', 'Shohrux Mamatov', 'rus', '123', 'student', 150),
            ('Asadbek Nurmamatov', 'Web Dasturlash', 'Alisher Usmonov', 'asad', '123', 'student', 950),
            ('Murod (Test Oquvchi)', 'Web Dasturlash', 'Alisher Usmonov', 'mrd', '123', 'student', 500)
        ]
        for s in students:
            c.execute("INSERT INTO users (name, group_name, teacher_name, login, password, role, coins) VALUES (?, ?, ?, ?, ?, ?, ?)", s)

        # Guruhlar
        groups = [
            ('Web Dasturlash', 'Alisher Usmonov'),
            ('Grafik Dizayn', 'Dilshod Rahimjonov'),
            ('Python Back-end', 'Shohrux Mamatov')
        ]
        for g in groups:
            c.execute("INSERT INTO groups (name, teacher_name) VALUES (?, ?)", g)

        # Mahsulotlar
        products = [
            ('Kino Chipta', 800, 'fa-ticket'),
            ('Logitech Sichqoncha', 1200, 'fa-computer-mouse'),
            ('Airpods Pro', 3500, 'fa-headphones'),
            ('Smart Soat', 5000, 'fa-stopwatch'),
            ('Brandovka Kepka', 600, 'fa-hat-cowboy'),
            ('Kitob (Bestseller)', 900, 'fa-book')
        ]
        for p in products:
            c.execute("INSERT INTO products (name, price, img) VALUES (?, ?, ?)", p)

    # Shartlar bo'sh bo'lsa boshlang'ich shartlar qo'shish
    c.execute("SELECT COUNT(*) FROM conditions")
    if c.fetchone()[0] == 0:
        default_conditions = [
            ('Uy vazifasi a\'lo topshirildi', 50),
            ('Darsda faol ishtirok', 30),
            ('Intizom va davomat 100%', 20),
            ('Loyiha muvaffaqiyatli topshirildi', 100),
            ('Qo\'shimcha vazifa bajarildi', 40)
        ]
        for cond in default_conditions:
            c.execute("INSERT INTO conditions (title, amount) VALUES (?, ?)", cond)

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

# ─── Modellar ─────────────────────────────────────────────────────────────────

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
    phone: Optional[str] = ''
    subject: Optional[str] = ''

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
    teacher_id: Optional[int] = None
    condition_title: Optional[str] = None

class ConditionData(BaseModel):
    title: str
    amount: int

class OrderStatus(BaseModel):
    status: str

# ─── Auth ─────────────────────────────────────────────────────────────────────

@app.post("/api/login")
def login(data: LoginData):
    db = get_db()
    user = db.execute("SELECT * FROM users WHERE login = ? AND password = ?", (data.login, data.password)).fetchone()
    db.close()
    if user:
        return user
    raise HTTPException(status_code=401, detail="Login yoki parol noto'g'ri")

# ─── Users (barcha rollar) ────────────────────────────────────────────────────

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
            "INSERT INTO users (name, group_name, teacher_name, login, password, role, coins, phone, subject) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (data.name, data.group_name, data.teacher_name, data.login, data.password, data.role, data.coins or 0, data.phone or '', data.subject or '')
        )
        db.commit()
        new_user = db.execute("SELECT * FROM users WHERE id=?", (cur.lastrowid,)).fetchone()
        db.close()
        return new_user
    except Exception as e:
        db.rollback()
        db.close()
        raise HTTPException(status_code=400, detail=str(e))

@app.put("/api/users/{user_id}")
def update_user(user_id: int, data: UserData):
    db = get_db()
    db.execute(
        "UPDATE users SET name=?, group_name=?, teacher_name=?, login=?, password=?, role=?, phone=?, subject=?, coins=? WHERE id=?",
        (data.name, data.group_name, data.teacher_name, data.login, data.password, data.role, data.phone or '', data.subject or '', data.coins or 0, user_id)
    )
    db.commit()
    user = db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
    db.close()
    return user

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
    user = db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
    if not user:
        db.close()
        raise HTTPException(status_code=404, detail="Foydalanuvchi topilmadi")

    teacher_coins = None
    if data.teacher_id:
        teacher = db.execute("SELECT * FROM users WHERE id=? AND role='teacher'", (data.teacher_id,)).fetchone()
        if teacher:
            if teacher['coins'] < data.amount:
                db.close()
                raise HTTPException(status_code=400, detail=f"Sizda yetarli coin yo'q! Mavjud coin: {teacher['coins']} ta")
            new_t_coins = teacher['coins'] - data.amount
            db.execute("UPDATE users SET coins=? WHERE id=?", (new_t_coins, data.teacher_id))
            teacher_coins = new_t_coins

    new_coins = user['coins'] + data.amount
    db.execute("UPDATE users SET coins=? WHERE id=?", (new_coins, user_id))
    db.commit()
    updated = db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
    db.close()
    return {"success": True, "new_coins": new_coins, "user": updated, "teacher_coins": teacher_coins}

# ─── Conditions (Shartlar) ───────────────────────────────────────────────────

@app.get("/api/conditions")
def get_conditions():
    db = get_db()
    conditions = db.execute("SELECT * FROM conditions ORDER BY id ASC").fetchall()
    db.close()
    return conditions

@app.post("/api/conditions")
def create_condition(data: ConditionData):
    db = get_db()
    cur = db.execute("INSERT INTO conditions (title, amount) VALUES (?, ?)", (data.title, data.amount))
    db.commit()
    new_cond = db.execute("SELECT * FROM conditions WHERE id=?", (cur.lastrowid,)).fetchone()
    db.close()
    return new_cond

@app.put("/api/conditions/{condition_id}")
def update_condition(condition_id: int, data: ConditionData):
    db = get_db()
    db.execute("UPDATE conditions SET title=?, amount=? WHERE id=?", (data.title, data.amount, condition_id))
    db.commit()
    updated = db.execute("SELECT * FROM conditions WHERE id=?", (condition_id,)).fetchone()
    db.close()
    return updated

@app.delete("/api/conditions/{condition_id}")
def delete_condition(condition_id: int):
    db = get_db()
    db.execute("DELETE FROM conditions WHERE id=?", (condition_id,))
    db.commit()
    db.close()
    return {"success": True}

# ─── Teachers (filterlangan) ──────────────────────────────────────────────────

@app.get("/api/teachers")
def get_teachers():
    db = get_db()
    teachers = db.execute("SELECT * FROM users WHERE role='teacher'").fetchall()
    db.close()
    return teachers

# ─── Students (filterlangan) ──────────────────────────────────────────────────

@app.get("/api/students")
def get_students():
    db = get_db()
    students = db.execute("SELECT * FROM users WHERE role='student'").fetchall()
    db.close()
    return students

# ─── Groups ───────────────────────────────────────────────────────────────────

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
    new_group = db.execute("SELECT * FROM groups WHERE id=?", (cur.lastrowid,)).fetchone()
    db.close()
    return new_group

@app.put("/api/groups/{group_id}")
def update_group(group_id: int, data: GroupData):
    db = get_db()
    # Guruh nomi o'zgarganda o'quvchilarni ham yangilash
    old = db.execute("SELECT * FROM groups WHERE id=?", (group_id,)).fetchone()
    if old and old['name'] != data.name:
        db.execute("UPDATE users SET group_name=? WHERE group_name=?", (data.name, old['name']))
    db.execute("UPDATE groups SET name=?, teacher_name=? WHERE id=?", (data.name, data.teacher_name, group_id))
    # O'quvchilarning teacher_name ni ham yangilash
    if old and old['teacher_name'] != data.teacher_name:
        db.execute("UPDATE users SET teacher_name=? WHERE group_name=? AND role='student'", (data.teacher_name, data.name))
    db.commit()
    updated = db.execute("SELECT * FROM groups WHERE id=?", (group_id,)).fetchone()
    db.close()
    return updated

@app.delete("/api/groups/{group_id}")
def delete_group(group_id: int):
    db = get_db()
    db.execute("DELETE FROM groups WHERE id=?", (group_id,))
    db.commit()
    db.close()
    return {"success": True}

# ─── Products ─────────────────────────────────────────────────────────────────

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
    new_prod = db.execute("SELECT * FROM products WHERE id=?", (cur.lastrowid,)).fetchone()
    db.close()
    return new_prod

@app.put("/api/products/{product_id}")
def update_product(product_id: int, data: ProductData):
    db = get_db()
    db.execute("UPDATE products SET name=?, price=?, img=? WHERE id=?", (data.name, data.price, data.img, product_id))
    db.commit()
    updated = db.execute("SELECT * FROM products WHERE id=?", (product_id,)).fetchone()
    db.close()
    return updated

@app.delete("/api/products/{product_id}")
def delete_product(product_id: int):
    db = get_db()
    db.execute("DELETE FROM products WHERE id=?", (product_id,))
    db.commit()
    db.close()
    return {"success": True}

# ─── Orders ───────────────────────────────────────────────────────────────────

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
    if not user:
        db.close()
        raise HTTPException(status_code=404, detail="O'quvchi topilmadi")
    if user['coins'] < data.price:
        db.close()
        raise HTTPException(status_code=400, detail="Mablag' yetarli emas")

    db.execute("UPDATE users SET coins = coins - ? WHERE id=?", (data.price, data.student_id))
    date_str = datetime.datetime.now().strftime("%d.%m.%Y, %H:%M")
    cur = db.execute(
        "INSERT INTO orders (student_id, product_id, price, status, date) VALUES (?, ?, ?, ?, ?)",
        (data.student_id, data.product_id, data.price, 'pending', date_str)
    )
    db.commit()
    new_coins = db.execute("SELECT coins FROM users WHERE id=?", (data.student_id,)).fetchone()['coins']
    db.close()
    return {"success": True, "order_id": cur.lastrowid, "new_coins": new_coins}

@app.put("/api/orders/{order_id}")
def update_order_status(order_id: int, data: OrderStatus):
    db = get_db()
    order = db.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone()
    if not order:
        db.close()
        raise HTTPException(status_code=404, detail="Ariza topilmadi")

    if data.status == 'rejected' and order['status'] == 'pending':
        db.execute("UPDATE users SET coins = coins + ? WHERE id=?", (order['price'], order['student_id']))

    db.execute("UPDATE orders SET status=? WHERE id=?", (data.status, order_id))
    db.commit()
    db.close()
    return {"success": True}

# ─── Static files ─────────────────────────────────────────────────────────────

# StaticFiles mount MUST be last — after all API routes
app.mount("/", StaticFiles(directory=".", html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("run:app", host="0.0.0.0", port=8000, reload=True)
