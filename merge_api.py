import re

def main():
    with open('app.js', 'r', encoding='utf-8') as f:
        app_js = f.read()

    # The API URL
    api_const = "const API_URL = 'http://localhost:8000/api';\n\n"

    # Define the replacement functions
    replacements = {
        r'function loadData\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function loadData() {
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
        
        r'function submitLogin\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function submitLogin() {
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

        r'function saveTeacher\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function saveTeacher() {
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

        r'function deleteTeacher\(id\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function deleteTeacher(id) {
    if(confirm("Rostdan ham o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("Ustoz o'chirildi", "success");
        loadData();
    }
}''',

        r'function saveStudent\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function saveStudent() {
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

        r'function deleteStudent\(id\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function deleteStudent(id) {
    if(confirm("Rostdan ham o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("O'quvchi o'chirildi", "success");
        loadData();
    }
}''',

        r'function saveGroup\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function saveGroup() {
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

        r'function deleteGroup\(id\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function deleteGroup(id) {
    if(confirm("Guruhni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/groups/' + id, {method: 'DELETE'});
        showNotification("Guruh o'chirildi", "success");
        loadData();
    }
}''',

        r'function saveProduct\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function saveProduct() {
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

        r'function deleteProduct\(id\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function deleteProduct(id) {
    if(confirm("Mahsulotni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/products/' + id, {method: 'DELETE'});
        showNotification("Mahsulot o'chirildi", "success");
        loadData();
    }
}''',

        r'function giveCoins\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function giveCoins() {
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

        r'function confirmBuy\(\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function confirmBuy() {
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

        r'function updateOrderStatus\(id, status\) \{[\s\S]*?(?=\n\n|\nfunction|$)': '''async function updateOrderStatus(id, status) {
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

    modified_js = api_const + app_js
    for pattern, repl in replacements.items():
        modified_js = re.sub(pattern, repl, modified_js, count=1)

    modified_js = modified_js.replace("document.getElementById('notification-container')", "document.getElementById('toast-container')")

    # Disable the initial mock data array assignments to avoid conflicts or confusion (optional, since loadData replaces them)
    # The arrays are defined like `let students = [...];`. loadData overwrites them anyway.

    with open('app_integrated.js', 'w', encoding='utf-8') as f:
        f.write(modified_js)

    print("Successfully created app_integrated.js with API integration!")

if __name__ == '__main__':
    main()
