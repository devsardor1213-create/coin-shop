import re

def get_function_bounds(code, func_name):
    # Find `function func_name` or `async function func_name`
    pattern = r'(?:async\s+)?function\s+' + func_name + r'\s*\('
    match = re.search(pattern, code)
    if not match:
        return -1, -1
    
    start_idx = match.start()
    
    # Find the opening brace
    brace_idx = code.find('{', start_idx)
    if brace_idx == -1:
        return -1, -1
        
    brace_count = 1
    idx = brace_idx + 1
    in_string = False
    str_char = ''
    while idx < len(code):
        char = code[idx]
        if in_string:
            if char == str_char and code[idx-1] != '\\':
                in_string = False
        else:
            if char in ["'", '"', '`']:
                in_string = True
                str_char = char
            elif char == '{':
                brace_count += 1
            elif char == '}':
                brace_count -= 1
                if brace_count == 0:
                    return start_idx, idx + 1
        idx += 1
        
    return -1, -1

with open('app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# Extract just the JS
start = app_js.find('function showNotification(')
if start != -1:
    js_code = app_js[start:]
    end = js_code.find('</script>')
    if end != -1:
        js_code = js_code[:end]
else:
    js_code = app_js

api_url = "const API_URL = 'http://localhost:8000/api';\n\n"

replacements = {
    'loadData': '''async function loadData() {
    try {
        let [uRes, gRes, pRes, oRes] = await Promise.all([
            fetch(API_URL + '/users'),
            fetch(API_URL + '/groups'),
            fetch(API_URL + '/products'),
            fetch(API_URL + '/orders')
        ]);
        let rawUsers = await uRes.json();
        let rawGroups = await gRes.json();
        shopItems = await pRes.json();
        ordersState = await oRes.json();
        
        let users = rawUsers.map(u => ({...u, group: u.group_name, teacher: u.teacher_name}));
        groupsState = rawGroups.map(g => ({...g, teacher: g.teacher_name}));
        
        students = users.filter(u => u.role === 'student');
        teachers = users.filter(u => u.role === 'teacher');
        
        if (currentUser) {
            let updated = users.find(u => u.id === currentUser.id);
            if (updated) currentUser = updated;
        }
        
        setupRoleUI();
        renderAll();
    } catch(e) {
        console.error("API error", e);
        showNotification("Server bilan bog'lanishda xatolik!", "error");
    }
}''',
    
    'submitLogin': '''async function submitLogin() {
    const loginVal = document.getElementById('login-input').value.trim();
    const passVal = document.getElementById('password-input').value.trim();
    
    try {
        let res = await fetch(API_URL + '/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({login: loginVal, password: passVal})
        });
        if(res.ok) {
            let user = await res.json();
            user.group = user.group_name;
            user.teacher = user.teacher_name;
            loginAs(user.role, user);
        } else {
            document.getElementById('login-error').classList.remove('hide');
        }
    } catch(e) {
        showNotification("Server xatosi", "error");
    }
}''',

    'saveTeacher': '''async function saveTeacher() {
    const name = document.getElementById('teacher-name').value;
    const login = document.getElementById('teacher-login').value;
    const pass = document.getElementById('teacher-password').value;
    try {
        let res = await fetch(API_URL + '/users', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: name, login: login, password: pass, role: 'teacher'})
        });
        if(res.ok) {
            showNotification("Ustoz qo'shildi", "success");
            closeModal('teacher-modal');
            loadData();
        } else {
            showNotification("Xatolik! Login band bo'lishi mumkin.", "error");
        }
    } catch(e) {
        showNotification("Server xatosi", "error");
    }
}''',

    'deleteTeacher': '''async function deleteTeacher(id) {
    if(confirm("Rostdan ham o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("Ustoz o'chirildi", "success");
        loadData();
    }
}''',

    'saveStudent': '''async function saveStudent() {
    const name = document.getElementById('student-name').value;
    const login = document.getElementById('student-login').value;
    const pass = document.getElementById('student-password').value;
    const group = document.getElementById('student-group').value;
    const teacher = groupsState.find(g => g.name === group)?.teacher || '';
    
    try {
        let res = await fetch(API_URL + '/users', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: name, group_name: group, teacher_name: teacher, login: login, password: pass, role: 'student'})
        });
        if (res.ok) {
            showNotification("O'quvchi qo'shildi", "success");
            closeModal('student-modal');
            loadData();
        } else {
            showNotification("Xatolik!", "error");
        }
    } catch(e) { showNotification("Xatolik", "error"); }
}''',

    'deleteStudent': '''async function deleteStudent(id) {
    if(confirm("Rostdan ham o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("O'quvchi o'chirildi", "success");
        loadData();
    }
}''',

    'saveGroup': '''async function saveGroup() {
    const name = document.getElementById('group-name').value;
    const teacher = document.getElementById('group-teacher').value;
    try {
        await fetch(API_URL + '/groups', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: name, teacher_name: teacher})
        });
        showNotification("Guruh saqlandi", "success");
        closeModal('group-modal');
        loadData();
    } catch(e) {}
}''',

    'deleteGroup': '''async function deleteGroup(id) {
    if(confirm("Guruhni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/groups/' + id, {method: 'DELETE'});
        showNotification("Guruh o'chirildi", "success");
        loadData();
    }
}''',

    'saveProduct': '''async function saveProduct() {
    const name = document.getElementById('product-name').value;
    const price = document.getElementById('product-price').value;
    const img = document.getElementById('product-img').value || 'fa-box';
    try {
        await fetch(API_URL + '/products', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: name, price: parseInt(price), img: img})
        });
        showNotification("Mahsulot qo'shildi", "success");
        closeModal('product-modal');
        loadData();
    } catch(e) {}
}''',

    'deleteProduct': '''async function deleteProduct(id) {
    if(confirm("Mahsulotni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/products/' + id, {method: 'DELETE'});
        showNotification("Mahsulot o'chirildi", "success");
        loadData();
    }
}''',

    'giveCoins': '''async function giveCoins() {
    const amount = parseInt(document.getElementById('coin-amount').value);
    const sId = parseInt(document.getElementById('coin-student-id').value);
    const st = students.find(s => s.id === sId);
    if(st && amount > 0) {
        try {
            await fetch(API_URL + '/users/' + sId, {
                method: 'PATCH',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({coins: st.coins + amount})
            });
            showNotification(`+${amount} Coin berildi!`, "success");
            closeModal('coin-modal');
            loadData();
        } catch(e) {}
    }
}''',

    'confirmBuy': '''async function confirmBuy() {
    const item = shopItems.find(x => x.id === buyingProductId);
    try {
        let res = await fetch(API_URL + '/orders', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({student_id: currentUser.id, product_id: item.id, price: item.price})
        });
        if (res.ok) {
            showNotification("Xarid arizasi yuborildi!", "success");
            closeModal('buy-modal');
            loadData();
        } else {
            showNotification("Coinda xatolik yoki yetarli emas!", "error");
        }
    } catch(e) {
        showNotification("Xaridni amalga oshirishda xatolik", "error");
    }
}''',

    'updateOrderStatus': '''async function updateOrderStatus(id, status) {
    try {
        await fetch(API_URL + '/orders/' + id, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({status: status})
        });
        showNotification("Ariza holati yangilandi", "success");
        loadData();
    } catch(e) {}
}'''
}

modified_js = js_code
for func, new_code in replacements.items():
    start_idx, end_idx = get_function_bounds(modified_js, func)
    if start_idx != -1:
        modified_js = modified_js[:start_idx] + new_code + modified_js[end_idx:]

modified_js = modified_js.replace("document.getElementById('notification-container')", "document.getElementById('toast-container')")

with open('app_integrated.js', 'w', encoding='utf-8') as f:
    f.write(api_url + modified_js)

print("Perfect extraction and replacement complete!")
