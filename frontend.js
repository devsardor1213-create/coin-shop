const API_URL = '/api';

let groupsState = [];
let students = [];
let teachers = [];
let shopItems = [];
let ordersState = [];

let currentRole = ''; 
let currentUser = null; 
let studentPage = 1;
const studentsPerPage = 5;
let buyingProductId = null;

async function loadData() {
    try {
        let [uRes, gRes, pRes, oRes] = await Promise.all([
            fetch(API_URL + '/users'),
            fetch(API_URL + '/groups'),
            fetch(API_URL + '/products'),
            fetch(API_URL + '/orders')
        ]);
        let users = await uRes.json();
        groupsState = await gRes.json();
        shopItems = await pRes.json();
        ordersState = await oRes.json();
        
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
}

function updateSelects() {
    let filterTeacher = document.getElementById('filter-teacher');
    let currentFilter = filterTeacher.value || 'all';
    filterTeacher.innerHTML = '<option value="all">Barcha Ustozlar</option>';
    teachers.forEach(t => filterTeacher.innerHTML += `<option value="${t.name}">${t.name}</option>`);
    filterTeacher.value = currentFilter;

    let groupTeacherSelect = document.getElementById('group-teacher');
    let currentT = groupTeacherSelect.value;
    groupTeacherSelect.innerHTML = '';
    teachers.forEach(t => groupTeacherSelect.innerHTML += `<option value="${t.name}">${t.name}</option>`);
    if(currentT && teachers.find(t=>t.name===currentT)) groupTeacherSelect.value = currentT;

    let filterGroup = document.getElementById('filter-group');
    let studentGroupSelect = document.getElementById('student-group');
    
    let visibleGroups = groupsState;
    if (currentRole === 'teacher') {
        visibleGroups = groupsState.filter(g => g.teacher_name === currentUser.name);
    }
    
    let currentFG = filterGroup.value || 'all';
    filterGroup.innerHTML = '<option value="all">Barcha guruhlar</option>';
    visibleGroups.forEach(g => filterGroup.innerHTML += `<option value="${g.name}">${g.name}</option>`);
    filterGroup.value = currentFG;

    let currentSG = studentGroupSelect.value;
    studentGroupSelect.innerHTML = '';
    visibleGroups.forEach(g => studentGroupSelect.innerHTML += `<option value="${g.name}">${g.name}</option>`);
    if(currentSG && visibleGroups.find(g=>g.name===currentSG)) studentGroupSelect.value = currentSG;
}

async function submitLogin() {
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
            loginAs(user.role, user);
        } else {
            showNotification("Login yoki parol noto'g'ri!", "error");
        }
    } catch(e) {
        showNotification("Server xatosi!", "error");
    }
}

function loginAs(role, userObj) {
    currentRole = role;
    currentUser = userObj;
    document.getElementById('login-screen').classList.add('hide');
    document.getElementById('app-layout').classList.remove('hide');
    
    document.getElementById('current-user-role').innerText = role === 'admin' ? 'Administrator' : (role === 'teacher' ? 'Ustoz' : 'O\'quvchi');
    document.getElementById('current-user-name').innerText = currentUser.name;
    document.getElementById('user-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=6366f1&color=fff`;
    
    document.getElementById('login-input').value = '';
    document.getElementById('password-input').value = '';
    
    setupRoleUI();
    navigate('dashboard');
    showNotification(`Xush kelibsiz, ${currentUser.name}!`, "success");
    loadData();
}

function logout() {
    document.getElementById('app-layout').classList.add('hide');
    document.getElementById('login-screen').classList.remove('hide');
    currentRole = '';
    currentUser = null;
}

function setupRoleUI() {
    if(!currentUser) return;
    const nav = document.getElementById('sidebar-nav');
    nav.innerHTML = `<a href="#" onclick="navigate('dashboard')" id="nav-dashboard" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-chart-pie w-5"></i><span>Dashboard</span></a>`;
    
    document.getElementById('student-balance-header').classList.add('hide');
    document.getElementById('btn-add-student').classList.add('hide');
    document.getElementById('filter-teacher').classList.add('hide');
    document.getElementById('btn-add-product').classList.add('hide');

    if (currentRole === 'admin') {
        nav.innerHTML += `
            <a href="#" onclick="navigate('orders')" id="nav-orders" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-list-check w-5"></i><span>Arizalar (Buyurtmalar)</span></a>
            <a href="#" onclick="navigate('groups')" id="nav-groups" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-layer-group w-5"></i><span>Guruhlar</span></a>
            <a href="#" onclick="navigate('students')" id="nav-students" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-users w-5"></i><span>O'quvchilar</span></a>
            <a href="#" onclick="navigate('teachers')" id="nav-teachers" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-chalkboard-user w-5"></i><span>O'qituvchilar</span></a>
            <a href="#" onclick="navigate('shop')" id="nav-shop" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-store w-5"></i><span>Coin Shop</span></a>
        `;
        document.getElementById('students-view-title').innerText = "Barcha O'quvchilar";
        document.getElementById('groups-view-title').innerText = "Barcha Guruhlar";
        document.getElementById('btn-add-student').classList.remove('hide');
        document.getElementById('filter-teacher').classList.remove('hide');
        document.getElementById('btn-add-product').classList.remove('hide');
        document.getElementById('group-teacher-wrapper').classList.remove('hide');
    } else if (currentRole === 'teacher') {
        nav.innerHTML += `
            <a href="#" onclick="navigate('groups')" id="nav-groups" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-layer-group w-5"></i><span>Guruhlarim</span></a>
            <a href="#" onclick="navigate('students')" id="nav-students" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-users w-5"></i><span>O'quvchilarim</span></a>
        `;
        document.getElementById('students-view-title').innerText = "Mening O'quvchilarim";
        document.getElementById('groups-view-title').innerText = "Mening Guruhlarim";
        document.getElementById('btn-add-student').classList.remove('hide');
        document.getElementById('group-teacher-wrapper').classList.add('hide');
    } else if (currentRole === 'student') {
        nav.innerHTML += `
            <a href="#" onclick="navigate('shop')" id="nav-shop" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-store w-5"></i><span>Coin Shop</span></a>
        `;
        document.getElementById('student-balance-header').classList.remove('hide');
    }
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

function navigate(view) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hide'));
    if(document.getElementById('view-' + view)) document.getElementById('view-' + view).classList.remove('hide');
    
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('bg-slate-800', 'text-white', 'border-r-4', 'border-primary');
        el.classList.add('text-slate-300');
    });
    if(document.getElementById('nav-' + view)) document.getElementById('nav-' + view).classList.add('bg-slate-800', 'text-white', 'border-r-4', 'border-primary');
    if(window.innerWidth < 768) { document.getElementById('sidebar').classList.remove('open'); }
}

function renderAll() {
    updateSelects();
    if(currentRole === 'student') {
        let me = students.find(s => s.id === currentUser.id);
        if(me) document.getElementById('header-coins').innerText = me.coins;
    }
    
    // Notifications
    const pendingOrders = ordersState.filter(o => o.status === 'pending');
    const dot = document.getElementById('notification-dot');
    if (pendingOrders.length > 0 && currentRole === 'admin') {
        dot.classList.remove('hide');
        dot.classList.add('animate-pulse');
    } else {
        dot.classList.add('hide');
        dot.classList.remove('animate-pulse');
    }
    
    renderDashboard();
    if(currentRole === 'admin') {
        renderGroups();
        renderStudents();
        renderTeachers();
        renderShop();
        renderOrders();
    } else if(currentRole === 'teacher') {
        renderGroups();
        renderStudents();
    } else if(currentRole === 'student') {
        renderShop();
    }
}

function renderDashboard() {
    const dash = document.getElementById('dashboard-content');
    if (currentRole === 'admin') {
        dash.innerHTML = `
            <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-2xl relative overflow-hidden">
                <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-20"></div>
                <div class="flex justify-between items-center mb-8 relative z-10">
                    <div>
                        <h2 class="text-3xl font-bold text-white mb-2">Salom, Admin! <i class="fa-solid fa-hand-wave text-amber-300"></i></h2>
                        <p class="text-slate-400">Tizimdagi umumiy statistika va so'nggi faolliklar.</p>
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-primary shadow-lg">
                        <div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Jami O'quvchilar</p><i class="fa-solid fa-users text-xl text-primary/50"></i></div>
                        <h3 class="text-4xl font-bold text-white">${students.length}</h3>
                    </div>
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-secondary shadow-lg">
                        <div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Ustozlar</p><i class="fa-solid fa-chalkboard-user text-xl text-secondary/50"></i></div>
                        <h3 class="text-4xl font-bold text-white">${teachers.length}</h3>
                    </div>
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500 shadow-lg">
                        <div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Guruhlar</p><i class="fa-solid fa-layer-group text-xl text-emerald-500/50"></i></div>
                        <h3 class="text-4xl font-bold text-white">${groupsState.length}</h3>
                    </div>
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-amber-500 shadow-lg">
                        <div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Kutilayotgan Arizalar</p><i class="fa-solid fa-clock-rotate-left text-xl text-amber-500/50"></i></div>
                        <h3 class="text-4xl font-bold text-white">${ordersState.filter(o=>o.status==='pending').length}</h3>
                    </div>
                </div>
            </div>
        `;
    } else if (currentRole === 'teacher') {
        let myGroups = groupsState.filter(g => g.teacher_name === currentUser.name);
        let myStudents = students.filter(s => s.teacher_name === currentUser.name);
        dash.innerHTML = `
            <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-2xl relative overflow-hidden">
                <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl opacity-20"></div>
                <div class="flex justify-between items-center mb-8 relative z-10">
                    <div><h2 class="text-3xl font-bold text-white mb-2">Salom, ${currentUser.name}! <i class="fa-solid fa-chalkboard-user text-emerald-400"></i></h2><p class="text-slate-400">Sizning umumiy ustozlik statistikangiz va ilg'or o'quvchilaringiz ro'yxati.</p></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Guruhlarim</p><i class="fa-solid fa-layer-group text-xl text-emerald-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myGroups.length}</h3></div>
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-blue-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">O'quvchilarim</p><i class="fa-solid fa-users text-xl text-blue-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myStudents.length}</h3></div>
                    <div class="glass-card p-6 rounded-2xl border-t-4 border-amber-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Jami Coinlar</p><i class="fa-solid fa-coins text-xl text-amber-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myStudents.reduce((a,b)=>a+b.coins,0)}</h3></div>
                </div>
            </div>
        `;
    } else if (currentRole === 'student') {
        let me = students.find(s => s.id === currentUser.id);
        dash.innerHTML = `
            <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-2xl relative overflow-hidden">
                <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-20"></div>
                <div class="flex justify-between items-center mb-8 relative z-10">
                    <div><h2 class="text-3xl font-bold text-white mb-2">Salom, ${me.name}! <i class="fa-solid fa-hand-wave text-amber-300"></i></h2><p class="text-slate-400">Sizning umumiy balansingiz va reyting natijalaringiz diagrammasi.</p></div>
                    <div class="text-right"><p class="text-slate-400 text-sm mb-1">Jami balansingiz</p><p class="text-4xl font-bold text-amber-400"><i class="fa-solid fa-coins text-2xl mr-2"></i>${me.coins}</p></div>
                </div>
            </div>
        `;
    }
}

function renderOrders() {
    const container = document.getElementById('orders-container');
    container.innerHTML = '';
    const pending = ordersState.filter(o => o.status === 'pending');
    document.getElementById('orders-count').innerText = pending.length > 0 ? `(${pending.length} ta yangi)` : '';
    
    if (ordersState.length === 0) {
        container.innerHTML = '<div class="col-span-full text-center py-12"><i class="fa-solid fa-inbox text-4xl text-slate-600 mb-4"></i><p class="text-slate-400">Hozircha arizalar yo\'q</p></div>';
        return;
    }
    
    ordersState.forEach(o => {
        let statusBadge = o.status === 'pending' ? '<span class="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/30"><i class="fa-regular fa-clock mr-1"></i>Kutilmoqda</span>' : 
                          o.status === 'approved' ? '<span class="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30"><i class="fa-solid fa-check mr-1"></i>Tasdiqlandi</span>' :
                          '<span class="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs font-bold border border-red-500/30"><i class="fa-solid fa-xmark mr-1"></i>Bekor qilindi</span>';
        
        let actions = o.status === 'pending' ? `
            <div class="flex gap-2 w-full">
                <button onclick="updateOrderStatus(${o.id}, 'approved')" class="flex-1 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition font-medium text-sm flex items-center justify-center gap-2"><i class="fa-solid fa-check"></i> Tasdiqlash</button>
                <button onclick="updateOrderStatus(${o.id}, 'rejected')" class="flex-1 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition font-medium text-sm flex items-center justify-center gap-2"><i class="fa-solid fa-xmark"></i> Bekor qilish</button>
            </div>
        ` : '';

        container.innerHTML += `
            <div class="glass-card rounded-2xl p-5 border border-slate-700/50 hover:border-primary/30 transition flex flex-col justify-between h-full group-card">
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                                <i class="fa-solid fa-gift text-primary"></i>
                            </div>
                            <div><p class="text-white font-bold">${o.studentName}</p><p class="text-xs text-slate-400">${o.date}</p></div>
                        </div>
                        ${statusBadge}
                    </div>
                    <div class="bg-slate-800/50 rounded-xl p-4 mb-4 border border-slate-700/50">
                        <p class="text-slate-300 text-sm mb-1">Xarid:</p>
                        <p class="text-white font-bold text-lg flex items-center justify-between">
                            ${o.productName}
                            <span class="text-amber-400 font-bold text-base"><i class="fa-solid fa-coins text-sm mr-1"></i>${o.price}</span>
                        </p>
                    </div>
                </div>
                ${actions}
            </div>
        `;
    });
}

async function updateOrderStatus(id, status) {
    try {
        await fetch(API_URL + '/orders/' + id, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({status: status})
        });
        showNotification("Ariza holati yangilandi!", status === 'approved' ? "success" : "error");
        loadData();
    } catch(e) {
        showNotification("Xatolik yuz berdi", "error");
    }
}

function renderGroups() {
    const container = document.getElementById('groups-container');
    container.innerHTML = '';
    let filtered = groupsState;
    if (currentRole === 'teacher') filtered = groupsState.filter(g => g.teacher_name === currentUser.name);

    filtered.forEach(g => {
        let groupStudentsCount = students.filter(s => s.group_name === g.name).length;
        let actions = '';
        if (currentRole === 'admin') {
            actions = `
                <button onclick="event.stopPropagation(); deleteGroup(${g.id})" class="w-8 h-8 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"><i class="fa-solid fa-trash"></i></button>
            `;
        }
        container.innerHTML += `
            <div onclick="document.getElementById('filter-group').value='${g.name}'; navigate('students'); renderStudents();" class="glass-card p-5 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition flex flex-col justify-between cursor-pointer shadow-lg group-card">
                <div class="flex items-start justify-between mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center"><i class="fa-solid fa-users-rectangle"></i></div>
                        <div>
                            <h4 class="text-white font-bold text-lg">${g.name}</h4>
                            <p class="text-xs text-slate-400"><i class="fa-solid fa-chalkboard-user mr-1"></i>${g.teacher_name}</p>
                        </div>
                    </div>
                </div>
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-700/50">
                    <div class="text-sm"><span class="text-white font-bold">${groupStudentsCount}</span> <span class="text-slate-400">ta o'quvchi</span></div>
                    <div class="flex gap-2">${actions}</div>
                </div>
            </div>
        `;
    });
}

function renderStudents() {
    const searchQuery = document.getElementById('search-student').value.toLowerCase();
    const filterGroup = document.getElementById('filter-group').value;
    const filterTeacher = document.getElementById('filter-teacher').value;

    let filtered = students;
    if(currentRole === 'teacher') {
        filtered = students.filter(s => s.teacher_name === currentUser.name);
    }

    filtered = filtered.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(searchQuery);
        const matchGroup = (!filterGroup || filterGroup === 'all') ? true : s.group_name === filterGroup;
        const matchTeacher = (!filterTeacher || filterTeacher === 'all') ? true : s.teacher_name === filterTeacher;
        return matchSearch && matchGroup && matchTeacher;
    });

    const totalPages = Math.ceil(filtered.length / studentsPerPage);
    if (studentPage > totalPages) studentPage = Math.max(1, totalPages);
    const start = (studentPage - 1) * studentsPerPage;
    const paginated = filtered.slice(start, start + studentsPerPage);

    const container = document.getElementById('students-container');
    container.innerHTML = '';
    paginated.forEach(s => {
        let adminInfo = currentRole === 'admin' ? `<div class="mt-4 p-3 rounded-lg bg-black/20 text-sm"><div class="flex justify-between mb-1"><span class="text-slate-400">Login:</span> <span class="font-mono text-primary font-bold">${s.login}</span></div><div class="flex justify-between"><span class="text-slate-400">Parol:</span> <span class="font-mono text-emerald-400 font-bold">${s.password}</span></div></div>` : '';
        let actions = '';
        if (currentRole === 'admin') {
            actions = `
                <button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center justify-center"><i class="fa-solid fa-coins"></i></button>
                <button onclick="event.stopPropagation(); deleteStudent(${s.id})" class="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition flex items-center justify-center"><i class="fa-solid fa-trash"></i></button>
            `;
        } else if (currentRole === 'teacher') {
            actions = `
                <button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center justify-center w-full"><i class="fa-solid fa-coins mr-2"></i> Coin berish</button>
            `;
        }

        container.innerHTML += `
            <div class="glass-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center gap-4 mb-4">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-14 h-14 rounded-full border-2 border-primary/30 shadow-md">
                        <div>
                            <h4 class="text-white font-bold text-lg">${s.name}</h4>
                            <p class="text-amber-400 font-bold text-sm flex items-center gap-1"><i class="fa-solid fa-coins"></i> ${s.coins}</p>
                        </div>
                    </div>
                    <div class="space-y-2 mb-2">
                        <p class="text-xs text-slate-400"><i class="fa-solid fa-layer-group w-4"></i> ${s.group_name}</p>
                        <p class="text-xs text-slate-400"><i class="fa-solid fa-chalkboard-user w-4"></i> ${s.teacher_name}</p>
                    </div>
                    ${adminInfo}
                </div>
                <div class="mt-4 pt-4 border-t border-slate-700/50 flex justify-end gap-2">
                    ${actions}
                </div>
            </div>
        `;
    });

    const pag = document.getElementById('students-pagination');
    pag.innerHTML = '';
    let pBtn = (num, text, disabled, active) => `<button onclick="changePage(${num})" ${disabled?'disabled':''} class="w-8 h-8 rounded flex items-center justify-center transition ${disabled ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed' : (active ? 'bg-primary text-white font-bold' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white')}">${text}</button>`;
    
    pag.innerHTML += pBtn(studentPage - 1, '<i class="fa-solid fa-chevron-left"></i>', studentPage <= 1, false);
    for(let i=1; i<=totalPages; i++) pag.innerHTML += pBtn(i, i, false, i === studentPage);
    pag.innerHTML += pBtn(studentPage + 1, '<i class="fa-solid fa-chevron-right"></i>', studentPage >= totalPages || totalPages === 0, false);
    document.getElementById('students-info').innerText = `Jami: ${filtered.length} ta o'quvchi`;
}

function changePage(page) { studentPage = page; renderStudents(); }

function renderTeachers() {
    const container = document.getElementById('teachers-container');
    container.innerHTML = '';
    teachers.forEach(t => {
        let tStudents = students.filter(s => s.teacher_name === t.name).length;
        container.innerHTML += `
            <div class="glass-card rounded-2xl p-5 border border-slate-700/50 hover:border-secondary/30 transition flex flex-col items-center text-center group-card relative overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random" class="w-20 h-20 rounded-full border-4 border-slate-800 shadow-xl mb-4 relative z-10">
                <h4 class="text-white font-bold text-lg relative z-10">${t.name}</h4>
                <p class="text-sm text-slate-400 mb-4 relative z-10"><i class="fa-solid fa-users mr-1 text-slate-500"></i> ${tStudents} ta o'quvchi</p>
                <div class="w-full flex gap-2 relative z-10 mt-auto">
                    <button onclick="deleteTeacher(${t.id})" class="flex-1 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition font-medium text-sm"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
    });
}

function renderShop() {
    const container = document.getElementById('shop-container');
    container.innerHTML = '';
    shopItems.forEach(item => {
        let btnHtml = '';
        if (currentRole === 'student') {
            let me = students.find(s => s.id === currentUser.id);
            if (me.coins >= item.price) {
                btnHtml = `<button onclick="openBuyModal(${item.id})" class="w-full btn-primary py-2 rounded-lg text-white font-bold transition flex items-center justify-center gap-2">Sotib olish</button>`;
            } else {
                btnHtml = `<button disabled class="w-full bg-slate-800 text-slate-500 py-2 rounded-lg font-bold cursor-not-allowed border border-slate-700 flex items-center justify-center gap-2"><i class="fa-solid fa-lock text-sm"></i> Mablag' yetarli emas</button>`;
            }
        } else {
            btnHtml = `<button onclick="deleteProduct(${item.id})" class="w-full py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition font-bold flex items-center justify-center gap-2"><i class="fa-solid fa-trash"></i> O'chirish</button>`;
        }
        
        container.innerHTML += `
            <div class="glass-card rounded-2xl p-5 border border-slate-700/50 hover:border-amber-500/30 transition flex flex-col h-full group-card">
                <div class="w-full h-40 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl mb-4 flex items-center justify-center border border-slate-700/50 shadow-inner group-hover:shadow-[0_0_15px_rgba(251,191,36,0.2)] transition">
                    <i class="fa-solid ${item.img} text-6xl text-slate-600 group-hover:text-amber-400 transition-colors duration-300"></i>
                </div>
                <h4 class="text-white font-bold text-lg mb-1">${item.name}</h4>
                <p class="text-amber-400 font-bold text-xl mb-4 flex items-center gap-2"><i class="fa-solid fa-coins text-amber-500"></i> ${item.price}</p>
                <div class="mt-auto">${btnHtml}</div>
            </div>
        `;
    });
}

// Modals
function openModal(id) {
    document.getElementById(id).classList.remove('hide');
    document.getElementById(id).querySelector('.glass-card').classList.add('scale-100');
    document.getElementById(id).querySelector('.glass-card').classList.remove('scale-95', 'opacity-0');
}

function closeModal(id) {
    document.getElementById(id).classList.add('hide');
    document.getElementById(id).querySelector('.glass-card').classList.remove('scale-100');
    document.getElementById(id).querySelector('.glass-card').classList.add('scale-95', 'opacity-0');
}

function openStudentModal() {
    document.getElementById('student-name').value = '';
    document.getElementById('student-login').value = '';
    document.getElementById('student-password').value = '';
    openModal('student-modal');
}

async function saveStudent() {
    const name = document.getElementById('student-name').value;
    const login = document.getElementById('student-login').value;
    const pass = document.getElementById('student-password').value;
    const group = document.getElementById('student-group').value;
    const teacher = groupsState.find(g => g.name === group)?.teacher_name || '';
    
    try {
        await fetch(API_URL + '/users', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: name, group_name: group, teacher_name: teacher, login: login, password: pass, role: 'student'})
        });
        showNotification("O'quvchi qo'shildi", "success");
        closeModal('student-modal');
        loadData();
    } catch(e) {}
}

async function deleteStudent(id) {
    if(confirm("Rostdan ham o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("O'quvchi o'chirildi", "success");
        loadData();
    }
}

function openGroupModal() {
    document.getElementById('group-name').value = '';
    openModal('group-modal');
}

async function saveGroup() {
    const name = document.getElementById('group-name').value;
    let teacher = document.getElementById('group-teacher').value;
    if (currentRole === 'teacher') {
        teacher = currentUser.name;
    }
    await fetch(API_URL + '/groups', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name, teacher_name: teacher})
    });
    showNotification("Guruh qo'shildi", "success");
    closeModal('group-modal');
    loadData();
}

async function deleteGroup(id) {
    if(confirm("Guruhni o'chirishga ishonchingiz komilmi?")) {
        await fetch(API_URL + '/groups/' + id, {method: 'DELETE'});
        showNotification("Guruh o'chirildi", "success");
        loadData();
    }
}

function openTeacherModal() {
    document.getElementById('teacher-name').value = '';
    document.getElementById('teacher-login').value = '';
    document.getElementById('teacher-password').value = '';
    openModal('teacher-modal');
}

async function saveTeacher() {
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
        showNotification("Server bilan bog'lanishda xatolik!", "error");
    }
}

async function deleteTeacher(id) {
    if(confirm("Ustozni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/users/' + id, {method: 'DELETE'});
        showNotification("Ustoz o'chirildi", "success");
        loadData();
    }
}

function openProductModal() {
    document.getElementById('product-name').value = '';
    document.getElementById('product-price').value = '';
    openModal('product-modal');
}

async function saveProduct() {
    const name = document.getElementById('product-name').value;
    const price = parseInt(document.getElementById('product-price').value);
    await fetch(API_URL + '/products', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name, price: price, img: 'fa-box'})
    });
    showNotification("Mahsulot qo'shildi", "success");
    closeModal('product-modal');
    loadData();
}

async function deleteProduct(id) {
    if(confirm("Mahsulotni o'chirmoqchimisiz?")) {
        await fetch(API_URL + '/products/' + id, {method: 'DELETE'});
        showNotification("Mahsulot o'chirildi", "success");
        loadData();
    }
}

function openCoinModal(id) {
    const s = students.find(x => x.id == id);
    document.getElementById('coin-student-name').innerText = s.name;
    document.getElementById('coin-student-id').value = id;
    document.getElementById('coin-amount').value = '';
    openModal('coin-modal');
}

async function giveCoins() {
    const id = document.getElementById('coin-student-id').value;
    const amount = parseInt(document.getElementById('coin-amount').value);
    if(amount > 0) {
        await fetch(API_URL + '/users/' + id + '/give-coin', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({amount: amount})
        });
        showNotification("Coin berildi!", "success");
        closeModal('coin-modal');
        loadData();
    }
}

function openBuyModal(id) {
    buyingProductId = id;
    const item = shopItems.find(x => x.id === id);
    document.getElementById('buy-product-name').innerText = item.name;
    document.getElementById('buy-product-price').innerText = item.price;
    openModal('buy-modal');
}

async function confirmBuy() {
    const item = shopItems.find(x => x.id === buyingProductId);
    try {
        await fetch(API_URL + '/orders', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({student_id: currentUser.id, product_id: item.id, price: item.price})
        });
        showNotification("Xarid arizasi yuborildi!", "success");
        closeModal('buy-modal');
        loadData();
    } catch(e) {
        showNotification("Xaridni amalga oshirishda xatolik", "error");
    }
}

// Notifications
function showNotification(msg, type="success") {
    const container = document.getElementById('toast-container');
    const notif = document.createElement('div');
    const colorClass = type === 'success' ? 'bg-emerald-500' : (type === 'error' ? 'bg-red-500' : 'bg-blue-500');
    const iconClass = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-circle-xmark' : 'fa-info-circle');
    
    notif.className = `flex items-center gap-3 px-4 py-3 rounded-xl text-white font-medium shadow-lg transform transition-all duration-300 translate-x-full opacity-0 ${colorClass}`;
    notif.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${msg}</span>`;
    
    container.appendChild(notif);
    
    setTimeout(() => { notif.classList.remove('translate-x-full', 'opacity-0'); }, 10);
    setTimeout(() => {
        notif.classList.add('translate-x-full', 'opacity-0');
        setTimeout(() => { notif.remove(); }, 300);
    }, 3000);
}

// Theme
const themes = ['dark', 'light', 'ocean'];
let currentTheme = localStorage.getItem('theme') || 'dark';

function cycleTheme() {
    let idx = themes.indexOf(currentTheme);
    idx = (idx + 1) % themes.length;
    setTheme(themes[idx]);
}

function setTheme(themeName) {
    currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('theme', themeName);
    
    const btn = document.getElementById('theme-btn');
    if(btn) {
        if(themeName === 'light') btn.innerHTML = '<i class="fa-solid fa-sun text-amber-500"></i>';
        else if(themeName === 'ocean') btn.innerHTML = '<i class="fa-solid fa-water text-cyan-400"></i>';
        else btn.innerHTML = '<i class="fa-solid fa-moon text-indigo-400"></i>';
    }
}

setTheme(currentTheme);
