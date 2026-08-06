const API_URL = '/api';

// ─── Notification ───────────────────────────────────────────────────────────

function showNotification(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');

    let icon = 'fa-check-circle';
    let color = 'text-emerald-400';
    let bg = 'bg-emerald-500/10 border-emerald-500/20';
    if (type === 'error') {
        icon = 'fa-circle-exclamation';
        color = 'text-red-400';
        bg = 'bg-red-500/10 border-red-500/20';
    } else if (type === 'info') {
        icon = 'fa-info-circle';
        color = 'text-blue-400';
        bg = 'bg-blue-500/10 border-blue-500/20';
    }

    toast.className = `glass-card border ${bg} rounded-xl p-4 flex items-center gap-3 shadow-2xl transform transition-all duration-500 translate-y-10 opacity-0 mb-2 max-w-sm backdrop-blur-xl pointer-events-auto`;
    toast.innerHTML = `<i class="fa-solid ${icon} ${color} text-xl shrink-0"></i><p class="text-white font-medium text-sm pr-2">${message}</p>`;
    container.appendChild(toast);

    setTimeout(() => { toast.classList.remove('translate-y-10', 'opacity-0'); }, 50);
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-x-10');
        setTimeout(() => toast.remove(), 500);
    }, 3500);
}

// ─── State ───────────────────────────────────────────────────────────────────

let teachers = [];
let groupsState = [];
let students = [];
let shopItems = [];
let ordersState = [];
let conditionsState = [];

let currentRole = '';
let currentUser = null;
let studentPage = 1;
const studentsPerPage = 8;
let buyingProductId = null;

// ─── Data Loading ─────────────────────────────────────────────────────────────

async function loadData() {
    try {
        let [uRes, gRes, pRes, oRes, cRes] = await Promise.all([
            fetch(API_URL + '/users'),
            fetch(API_URL + '/groups'),
            fetch(API_URL + '/products'),
            fetch(API_URL + '/orders'),
            fetch(API_URL + '/conditions')
        ]);

        if (!uRes.ok || !gRes.ok || !pRes.ok || !oRes.ok || !cRes.ok) throw new Error('API error');

        let users = await uRes.json();
        groupsState = await gRes.json();
        shopItems = await pRes.json();
        ordersState = await oRes.json();
        conditionsState = await cRes.json();

        students = users.filter(u => u.role === 'student');
        teachers = users.filter(u => u.role === 'teacher');

        if (currentUser) {
            let updated = users.find(u => u.id === currentUser.id);
            if (updated) currentUser = updated;
        }

        renderAll();
    } catch (e) {
        console.error('loadData xatosi:', e);
        showNotification("Server bilan bog'lanishda xatolik!", "error");
    }
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

async function submitLogin() {
    const loginVal = document.getElementById('login-input').value.trim();
    const passVal = document.getElementById('password-input').value.trim();

    if (!loginVal || !passVal) {
        showNotification("Login va parolni kiriting!", "error");
        return;
    }

    try {
        let res = await fetch(API_URL + '/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ login: loginVal, password: passVal })
        });

        if (res.ok) {
            let user = await res.json();
            loginAs(user.role, user);
        } else {
            showNotification("Login yoki parol noto'g'ri!", "error");
        }
    } catch (e) {
        showNotification("Crash: " + e.message, "error");
        console.error(e);
    }
}

function loginAs(role, userObj) {
    currentRole = role;
    currentUser = userObj;
    localStorage.setItem('currentRole', role);
    localStorage.setItem('currentUser', JSON.stringify(userObj));

    document.getElementById('login-screen').classList.add('hide');
    document.getElementById('app-layout').classList.remove('hide');

    document.getElementById('current-user-role').innerText =
        role === 'admin' ? 'Administrator' : (role === 'teacher' ? 'Ustoz' : "O'quvchi");
    document.getElementById('current-user-name').innerText = currentUser.name;
    document.getElementById('user-avatar').src =
        `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=6366f1&color=fff`;

    document.getElementById('login-input').value = '';
    document.getElementById('password-input').value = '';

    setupRoleUI();
    navigate('dashboard');
    showNotification(`Xush kelibsiz, ${currentUser.name}!`, "success");
    loadData();
}

function logout() {
    localStorage.removeItem('currentRole');
    localStorage.removeItem('currentUser');
    document.getElementById('app-layout').classList.add('hide');
    document.getElementById('login-screen').classList.remove('hide');
    currentRole = '';
    currentUser = null;
    students = [];
    teachers = [];
    groupsState = [];
    shopItems = [];
    ordersState = [];
}

// ─── UI Setup ─────────────────────────────────────────────────────────────────

function setupRoleUI() {
    const nav = document.getElementById('sidebar-nav');
    nav.innerHTML = `<a href="#" onclick="navigate('dashboard')" id="nav-dashboard" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-chart-pie w-5"></i><span>Dashboard</span></a>`;

    document.getElementById('student-balance-header').classList.add('hide');
    const tbh = document.getElementById('teacher-balance-header');
    if (tbh) tbh.classList.add('hide');
    document.getElementById('btn-add-student').classList.add('hide');
    document.getElementById('filter-teacher').classList.add('hide');
    document.getElementById('btn-add-product').classList.add('hide');
    document.getElementById('col-login').classList.add('hide');
    document.getElementById('col-actions').classList.add('hide');

    let btnAddCond = document.getElementById('btn-add-condition');
    if (btnAddCond) btnAddCond.classList.add('hide');

    if (currentRole === 'admin') {
        nav.innerHTML += `
        <a href="#" onclick="navigate('orders')" id="nav-orders" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-list-check w-5"></i><span>Arizalar (Buyurtmalar)</span></a>
        <a href="#" onclick="navigate('groups')" id="nav-groups" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-layer-group w-5"></i><span>Guruhlar</span></a>
        <a href="#" onclick="navigate('students')" id="nav-students" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-users w-5"></i><span>O'quvchilar</span></a>
        <a href="#" onclick="navigate('teachers')" id="nav-teachers" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-chalkboard-user w-5"></i><span>O'qituvchilar</span></a>
        <a href="#" onclick="navigate('conditions')" id="nav-conditions" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-list-ul w-5"></i><span>Shartlar</span></a>
        <a href="#" onclick="navigate('given-gifts')" id="nav-given-gifts" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-gift w-5 text-purple-400"></i><span>Berilgan Sovg'alar</span></a>
        <a href="#" onclick="navigate('shop')" id="nav-shop" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-store w-5"></i><span>Coin Shop</span></a>`;
        document.getElementById('students-view-title').innerText = "Barcha O'quvchilar";
        document.getElementById('groups-view-title').innerText = "Barcha Guruhlar";
        document.getElementById('btn-add-student').classList.remove('hide');
        document.getElementById('filter-teacher').classList.remove('hide');
        document.getElementById('btn-add-product').classList.remove('hide');
        if (btnAddCond) btnAddCond.classList.remove('hide');
        document.getElementById('col-login').classList.remove('hide');
        document.getElementById('col-actions').classList.remove('hide');
        document.getElementById('group-teacher-wrapper').classList.remove('hide');
    } else if (currentRole === 'teacher') {
        nav.innerHTML += `
        <a href="#" onclick="navigate('groups')" id="nav-groups" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-layer-group w-5"></i><span>Guruhlarim</span></a>
        <a href="#" onclick="navigate('students')" id="nav-students" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-users w-5"></i><span>O'quvchilarim</span></a>`;
        document.getElementById('students-view-title').innerText = "Mening O'quvchilarim";
        document.getElementById('groups-view-title').innerText = "Mening Guruhlarim";
        document.getElementById('btn-add-student').classList.remove('hide');
        document.getElementById('col-actions').classList.remove('hide');
        document.getElementById('group-teacher-wrapper').classList.add('hide');
        if (tbh) tbh.classList.remove('hide');
    } else if (currentRole === 'student') {
        nav.innerHTML += `
        <a href="#" onclick="navigate('shop')" id="nav-shop" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-store w-5"></i><span>Coin Shop</span></a>
        <a href="#" onclick="navigate('my-gifts')" id="nav-my-gifts" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-gift w-5 text-secondary"></i><span>Mening Sovg'alarim</span></a>`;
        document.getElementById('student-balance-header').classList.remove('hide');
    }

    updateSelects();
}

function updateSelects() {
    let filterTeacher = document.getElementById('filter-teacher');
    if (filterTeacher) {
        let currentFilter = filterTeacher.value || 'all';
        filterTeacher.innerHTML = '<option value="all">Barcha Ustozlar</option>';
        teachers.forEach(t => filterTeacher.innerHTML += `<option value="${t.name}">${t.name}</option>`);
        filterTeacher.value = currentFilter;
    }

    let groupTeacherSelect = document.getElementById('group-teacher');
    if (groupTeacherSelect) {
        let currentT = groupTeacherSelect.value;
        groupTeacherSelect.innerHTML = '';
        teachers.forEach(t => groupTeacherSelect.innerHTML += `<option value="${t.name}">${t.name}</option>`);
        if (currentT && teachers.find(t => t.name === currentT)) groupTeacherSelect.value = currentT;
    }

    let filterGroup = document.getElementById('filter-group');
    let studentGroupSelect = document.getElementById('student-group');

    let visibleGroups = groupsState;
    if (currentRole === 'teacher') {
        visibleGroups = groupsState.filter(g => g.teacher_name === currentUser.name);
    }

    if (filterGroup) {
        let currentFG = filterGroup.value || 'all';
        filterGroup.innerHTML = '<option value="all">Barcha guruhlar</option>';
        visibleGroups.forEach(g => filterGroup.innerHTML += `<option value="${g.name}">${g.name}</option>`);
        filterGroup.value = currentFG;
    }

    if (studentGroupSelect) {
        let currentSG = studentGroupSelect.value;
        studentGroupSelect.innerHTML = '';
        visibleGroups.forEach(g => studentGroupSelect.innerHTML += `<option value="${g.name}">${g.name}</option>`);
        if (currentSG && visibleGroups.find(g => g.name === currentSG)) studentGroupSelect.value = currentSG;
    }
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

function navigate(view) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hide'));
    if (document.getElementById('view-' + view)) document.getElementById('view-' + view).classList.remove('hide');

    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('bg-slate-800', 'text-white', 'border-r-4', 'border-primary');
        el.classList.add('text-slate-300');
    });
    if (document.getElementById('nav-' + view))
        document.getElementById('nav-' + view).classList.add('bg-slate-800', 'text-white', 'border-r-4', 'border-primary');

    const titles = { dashboard: 'Dashboard', orders: 'Arizalar', groups: 'Guruhlar', students: "O'quvchilar", teachers: "O'qituvchilar", conditions: "Coin Shartlari", shop: 'Coin Shop' };
    document.getElementById('page-title').innerText = titles[view] || view;

    if (view === 'conditions') renderConditions();
    if (view === 'students') renderStudents();
    if (view === 'teachers') renderTeachers();
    if (view === 'groups') renderGroups();
    if (view === 'shop') renderShop();
    if (view === 'orders') renderOrders();

    if (window.innerWidth < 768) document.getElementById('sidebar').classList.remove('open');
}

// ─── Render All ───────────────────────────────────────────────────────────────

function renderAll() {
    updateSelects();

    if (currentRole === 'student') {
        const me = students.find(s => s.id === currentUser.id);
        if (me) {
            currentUser = me;
            document.getElementById('header-coins').innerText = me.coins;
        }
    } else if (currentRole === 'teacher') {
        const me = teachers.find(t => t.id === currentUser.id);
        if (me) {
            currentUser = me;
            const htc = document.getElementById('header-teacher-coins');
            if (htc) htc.innerText = me.coins || 0;
        }
    }

    updateNotification();
    renderDashboard();

    if (currentRole === 'admin') {
        renderOrders();
        renderGroups();
        renderStudents();
        renderTeachers();
        renderConditions();
        renderShop();
        renderGivenGifts();
        renderMyGifts();
    } else if (currentRole === 'teacher') {
        renderGroups();
        renderStudents();
    } else if (currentRole === 'student') {
        renderShop();
        renderMyGifts();
    }
}

function updateNotification() {
    const dot = document.getElementById('notification-dot');
    if (!dot) return;

    if (currentRole === 'admin') {
        const pendingCount = ordersState.filter(o => o.status === 'pending').length;
        if (pendingCount > 0) {
            dot.classList.remove('hide');
            dot.classList.add('animate-pulse');
        } else {
            dot.classList.add('hide');
            dot.classList.remove('animate-pulse');
        }
    } else {
        dot.classList.add('hide');
    }
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function renderDashboard() {
    const dash = document.getElementById('dashboard-content');
    dash.innerHTML = '';

    if (currentRole === 'admin') {
        let topStudentsHtml = '';
        let topStudents = [...students].sort((a, b) => b.coins - a.coins).slice(0, 4);
        let badges = ['text-yellow-500', 'text-slate-300', 'text-orange-400', 'text-slate-500'];
        topStudents.forEach((s, i) => {
            topStudentsHtml += `
            <div class="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition">
                <div class="flex items-center gap-3">
                    <div class="${badges[i] || 'text-slate-500'} font-bold w-4 text-center">${i + 1}</div>
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-10 h-10 rounded-full">
                    <div><p class="text-white text-sm font-medium">${s.name}</p><p class="text-slate-400 text-xs">${s.group_name || ''}</p></div>
                </div>
                <div class="text-amber-400 font-bold text-sm">${s.coins} <i class="fa-solid fa-coins text-xs"></i></div>
            </div>`;
        });

        let recentOrdersHtml = '';
        ordersState.slice(0, 3).forEach(o => {
            let statusBadge = o.status === 'pending'
                ? `<span class="px-2 py-1 rounded-full text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20">Kutilmoqda</span>`
                : o.status === 'approved'
                ? `<span class="px-2 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Tasdiqlandi</span>`
                : `<span class="px-2 py-1 rounded-full text-xs bg-red-500/10 text-red-400 border border-red-500/20">Bekor qilindi</span>`;
            recentOrdersHtml += `
            <tr class="hover:bg-slate-800/30 transition">
                <td class="py-3 flex items-center gap-3"><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(o.studentName)}&background=random" class="w-8 h-8 rounded-full"><span class="text-white text-sm">${o.studentName}</span></td>
                <td class="py-3 text-slate-300 text-sm">${o.productName}</td>
                <td class="py-3 text-amber-400 font-bold text-sm">${o.price}</td>
                <td class="py-3">${statusBadge}</td>
            </tr>`;
        });
        if (!recentOrdersHtml) recentOrdersHtml = '<tr><td colspan="4" class="p-4 text-slate-400 text-center text-sm">Hozircha buyurtmalar yo\'q</td></tr>';

        dash.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Jami O'quvchilar</p><h3 class="text-3xl font-bold text-white">${students.length}</h3></div><div class="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-xl"><i class="fa-solid fa-users"></i></div></div></div>
            <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Aylanma Coinlar</p><h3 class="text-3xl font-bold text-white">${students.reduce((a, b) => a + b.coins, 0)}</h3></div><div class="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-xl"><i class="fa-solid fa-coins"></i></div></div></div>
            <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">O'qituvchilar</p><h3 class="text-3xl font-bold text-white">${teachers.length}</h3></div><div class="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-xl"><i class="fa-solid fa-chalkboard-user"></i></div></div></div>
            <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Kutilayotgan Arizalar</p><h3 class="text-3xl font-bold text-white">${ordersState.filter(o => o.status === 'pending').length}</h3></div><div class="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl"><i class="fa-solid fa-clock"></i></div></div></div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div class="lg:col-span-2 glass-card rounded-2xl p-6">
                <div class="flex justify-between items-center mb-5"><h3 class="text-lg font-bold text-white">So'nggi Xarid Arizalari</h3><button onclick="navigate('orders')" class="text-sm text-primary hover:text-indigo-400 font-medium">Barchasi <i class="fa-solid fa-chevron-right ml-1 text-xs"></i></button></div>
                <div class="overflow-x-auto"><table class="w-full text-left"><thead><tr class="text-slate-400 text-sm"><th class="pb-3">O'quvchi</th><th class="pb-3">Mahsulot</th><th class="pb-3">Narxi</th><th class="pb-3">Holat</th></tr></thead><tbody>${recentOrdersHtml}</tbody></table></div>
            </div>
            <div class="glass-card rounded-2xl p-6"><h3 class="text-lg font-bold text-white mb-5">Top O'quvchilar</h3><div class="space-y-3">${topStudentsHtml || '<p class="text-slate-400 text-sm">Hozircha o\'quvchilar yo\'q</p>'}</div></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="glass-card rounded-2xl p-6">
                <h3 class="text-lg font-bold text-white mb-5">Tezkor Amallar</h3>
                <div class="grid grid-cols-2 gap-4">
                    <button onclick="navigate('students'); setTimeout(openStudentModal, 100)" class="p-4 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition flex flex-col items-center gap-2 border border-blue-500/20"><i class="fa-solid fa-user-plus text-2xl"></i><span class="text-sm font-medium">O'quvchi Qo'shish</span></button>
                    <button onclick="navigate('teachers'); setTimeout(openTeacherModal, 100)" class="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition flex flex-col items-center gap-2 border border-emerald-500/20"><i class="fa-solid fa-chalkboard-user text-2xl"></i><span class="text-sm font-medium">Ustoz Qo'shish</span></button>
                    <button onclick="navigate('shop'); setTimeout(openProductModal, 100)" class="p-4 rounded-xl bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex flex-col items-center gap-2 border border-amber-500/20"><i class="fa-solid fa-box-open text-2xl"></i><span class="text-sm font-medium">Mahsulot Qo'shish</span></button>
                    <button onclick="navigate('groups'); setTimeout(openGroupModal, 100)" class="p-4 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white transition flex flex-col items-center gap-2 border border-purple-500/20"><i class="fa-solid fa-layer-group text-2xl"></i><span class="text-sm font-medium">Guruh Qo'shish</span></button>
                </div>
            </div>
            <div class="glass-card rounded-2xl p-6">
                <h3 class="text-lg font-bold text-white mb-5">Tizim Statistikasi</h3>
                <div class="space-y-3">
                    <div class="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg"><span class="text-slate-400 text-sm">Tasdiqlangan arizalar</span><span class="text-emerald-400 font-bold">${ordersState.filter(o => o.status === 'approved').length}</span></div>
                    <div class="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg"><span class="text-slate-400 text-sm">Bekor qilingan arizalar</span><span class="text-red-400 font-bold">${ordersState.filter(o => o.status === 'rejected').length}</span></div>
                    <div class="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg"><span class="text-slate-400 text-sm">Jami guruhlar</span><span class="text-primary font-bold">${groupsState.length}</span></div>
                    <div class="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg"><span class="text-slate-400 text-sm">Jami mahsulotlar</span><span class="text-purple-400 font-bold">${shopItems.length}</span></div>
                </div>
            </div>
        </div>`;

    } else if (currentRole === 'teacher') {
        let myGroups = groupsState.filter(g => g.teacher_name === currentUser.name);
        let myStudents = students.filter(s => s.teacher_name === currentUser.name);
        let myTopHtml = '';
        [...myStudents].sort((a, b) => b.coins - a.coins).slice(0, 5).forEach((s, i) => {
            let badges = ['text-yellow-500', 'text-slate-300', 'text-orange-400', 'text-slate-500', 'text-slate-500'];
            myTopHtml += `<div class="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition"><div class="flex items-center gap-3"><div class="${badges[i]} font-bold w-4 text-center">${i + 1}</div><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-10 h-10 rounded-full"><div><p class="text-white text-sm font-medium">${s.name}</p><p class="text-slate-400 text-xs">${s.group_name || ''}</p></div></div><div class="text-amber-400 font-bold text-sm">${s.coins} <i class="fa-solid fa-coins text-xs"></i></div></div>`;
        });
        let myGroupsHtml = '';
        myGroups.forEach(g => {
            let gStudents = myStudents.filter(s => s.group_name === g.name);
            myGroupsHtml += `<div class="flex items-center justify-between p-4 rounded-xl bg-slate-800/50"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center"><i class="fa-solid fa-users-rectangle"></i></div><div><h4 class="text-white font-bold text-sm">${g.name}</h4><p class="text-slate-400 text-xs">${gStudents.length} ta o'quvchi</p></div></div><div class="text-amber-400 font-bold text-sm">${gStudents.reduce((a, b) => a + b.coins, 0)} <i class="fa-solid fa-coins text-xs"></i></div></div>`;
        });

        dash.innerHTML = `
        <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl relative overflow-hidden">
            <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-emerald-500/20 rounded-full blur-2xl opacity-20"></div>
            <div class="mb-8 relative z-10"><h2 class="text-3xl font-bold text-white mb-2">Salom, ${currentUser.name}! <i class="fa-solid fa-chalkboard-user text-emerald-400"></i></h2><p class="text-slate-400">Sizning ustozlik statistikangiz.</p></div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500"><p class="text-slate-300 font-medium mb-2">Guruhlarim</p><h3 class="text-4xl font-bold text-white">${myGroups.length}</h3></div>
                <div class="glass-card p-6 rounded-2xl border-t-4 border-blue-500"><p class="text-slate-300 font-medium mb-2">O'quvchilarim</p><h3 class="text-4xl font-bold text-white">${myStudents.length}</h3></div>
                <div class="glass-card p-6 rounded-2xl border-t-4 border-amber-500"><p class="text-slate-300 font-medium mb-2">Jami Coinlar</p><h3 class="text-4xl font-bold text-white">${myStudents.reduce((a, b) => a + b.coins, 0)}</h3></div>
            </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="glass-card rounded-2xl p-6"><h3 class="text-lg font-bold text-white mb-5">Top O'quvchilarim <i class="fa-solid fa-trophy text-yellow-500 ml-2"></i></h3><div class="space-y-3">${myTopHtml || '<p class="text-slate-400 text-sm">Hozircha o\'quvchilar yo\'q</p>'}</div></div>
            <div class="glass-card rounded-2xl p-6"><h3 class="text-lg font-bold text-white mb-5">Guruhlar Statistikasi</h3><div class="space-y-3">${myGroupsHtml || '<p class="text-slate-400 text-sm">Hozircha guruhlar yo\'q</p>'}</div></div>
        </div>`;

    } else if (currentRole === 'student') {
        let me = students.find(s => s.id === currentUser.id) || currentUser;
        let allSorted = [...students].sort((a, b) => b.coins - a.coins);
        let myGlobalRank = students.filter(s => s.coins > me.coins).length + 1;
        let groupSorted = students.filter(s => s.group_name === me.group_name).sort((a, b) => b.coins - a.coins);
        let myGroupRank = groupSorted.filter(s => s.coins > me.coins).length + 1;
        let teacherSorted = students.filter(s => s.teacher_name === me.teacher_name).sort((a, b) => b.coins - a.coins);
        let myTeacherRank = teacherSorted.filter(s => s.coins > me.coins).length + 1;
        let globPct = students.length > 0 ? Math.max(10, ((students.length - myGlobalRank + 1) / students.length) * 100) : 10;
        let grpPct = groupSorted.length > 0 ? Math.max(10, ((groupSorted.length - myGroupRank + 1) / groupSorted.length) * 100) : 10;
        let tchrPct = teacherSorted.length > 0 ? Math.max(10, ((teacherSorted.length - myTeacherRank + 1) / teacherSorted.length) * 100) : 10;

        dash.innerHTML = `
        <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl relative overflow-hidden">
            <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-primary/20 rounded-full blur-2xl opacity-20"></div>
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10 gap-4">
                <div><h2 class="text-3xl font-bold text-white mb-2">Salom, ${me.name}! <i class="fa-solid fa-hand-wave text-amber-300"></i></h2><p class="text-slate-400">Sizning balansingiz va reyting natijalaringiz.</p></div>
                <div class="text-right"><p class="text-slate-400 text-sm mb-1">Jami balansingiz</p><p class="text-4xl font-bold text-amber-400"><i class="fa-solid fa-coins text-2xl mr-2"></i>${me.coins}</p></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                <div class="glass-card p-6 rounded-2xl border-t-4 border-primary"><p class="text-slate-300 font-medium mb-3">Markaz bo'yicha</p><h3 class="text-4xl font-bold text-white mb-4">#${myGlobalRank} <span class="text-sm font-normal text-slate-500">/ ${students.length} ta</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-blue-500 to-primary h-3 rounded-full" style="width: ${globPct}%"></div></div></div>
                <div class="glass-card p-6 rounded-2xl border-t-4 border-secondary"><p class="text-slate-300 font-medium mb-3">Guruh bo'yicha</p><h3 class="text-4xl font-bold text-white mb-4">#${myGroupRank} <span class="text-sm font-normal text-slate-500">/ ${groupSorted.length} ta</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-purple-500 to-secondary h-3 rounded-full" style="width: ${grpPct}%"></div></div></div>
                <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500"><p class="text-slate-300 font-medium mb-3">Ustozingiz bo'yicha</p><h3 class="text-4xl font-bold text-white mb-4">#${myTeacherRank} <span class="text-sm font-normal text-slate-500">/ ${teacherSorted.length} ta</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-teal-400 to-emerald-500 h-3 rounded-full" style="width: ${tchrPct}%"></div></div></div>
            </div>
        </div>`;
    }
}

// ─── Orders ───────────────────────────────────────────────────────────────────

function renderOrders() {
    const container = document.getElementById('orders-container');
    const countLabel = document.getElementById('orders-count');
    if (!container) return;
    container.innerHTML = '';
    if (countLabel) countLabel.innerText = `(${ordersState.length} ta)`;

    if (ordersState.length === 0) {
        container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl">Hozircha arizalar yo\'q</div>';
        return;
    }

    ordersState.forEach(o => {
        let statusBadge = '';
        let actions = '';
        const pObj = shopItems.find(x => x.id === o.product_id) || { img: 'fa-box' };
        let imgVal = pObj.img || 'fa-box';
        let pImg = imgVal.includes('http') || imgVal.includes('/') || imgVal.startsWith('data:')
            ? `<img src="${imgVal}" class="w-full h-full object-cover rounded-xl">`
            : `<i class="fa-solid ${imgVal} text-3xl"></i>`;

        if (o.status === 'pending') {
            statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1 w-max"><i class="fa-solid fa-clock"></i> Kutilmoqda</span>`;
            actions = `<div class="grid grid-cols-2 gap-2 mt-4"><button onclick="approveOrder(${o.id})" class="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white transition font-bold text-sm"><i class="fa-solid fa-check"></i> Tasdiqlash</button><button onclick="cancelOrder(${o.id})" class="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition font-bold text-sm"><i class="fa-solid fa-xmark"></i> Bekor qilish</button></div>`;
        } else if (o.status === 'approved') {
            statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1 w-max"><i class="fa-solid fa-check"></i> Tasdiqlandi</span>`;
        } else {
            statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1 w-max"><i class="fa-solid fa-xmark"></i> Bekor qilindi</span>`;
        }

        container.innerHTML += `
        <div class="glass-card rounded-2xl p-5 border-t-4 ${o.status === 'pending' ? 'border-amber-400' : (o.status === 'approved' ? 'border-emerald-500' : 'border-red-500')} flex flex-col justify-between group hover:-translate-y-1 transition duration-300">
            <div>
                <div class="flex justify-between items-start mb-5">
                    <div class="flex items-center gap-3">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(o.studentName)}&background=random" class="w-12 h-12 rounded-full border-2 border-slate-700">
                        <div><p class="text-white font-bold">${o.studentName}</p><p class="text-xs text-slate-400"><i class="fa-solid fa-calendar-alt mr-1"></i>${o.date}</p></div>
                    </div>
                    ${statusBadge}
                </div>
                <div class="bg-slate-800/80 rounded-xl p-3 flex gap-4 items-center">
                    <div class="w-16 h-16 rounded-xl bg-slate-700 flex items-center justify-center text-slate-400 overflow-hidden shrink-0">${pImg}</div>
                    <div><p class="text-slate-400 text-xs mb-1">Xarid mahsuloti:</p><p class="text-white font-bold">${o.productName}</p><p class="text-amber-400 font-extrabold text-lg"><i class="fa-solid fa-coins text-sm mr-1"></i>${o.price}</p></div>
                </div>
            </div>
            ${actions}
        </div>`;
    });
}

async function approveOrder(id) {
    if (confirm("Ushbu xaridni tasdiqlaysizmi?")) {
        try {
            let res = await fetch(API_URL + '/orders/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'approved' })
            });
            if (res.ok) { showNotification("Xarid tasdiqlandi!", "success"); loadData(); }
            else showNotification("Xatolik yuz berdi!", "error");
        } catch (e) { showNotification("Server xatosi!", "error"); }
    }
}

async function cancelOrder(id) {
    if (confirm("Xaridni bekor qilib, coinlarni qaytarasizmi?")) {
        try {
            let res = await fetch(API_URL + '/orders/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'rejected' })
            });
            if (res.ok) { showNotification("Xarid bekor qilindi. Coinlar qaytarildi.", "info"); loadData(); }
            else showNotification("Xatolik yuz berdi!", "error");
        } catch (e) { showNotification("Server xatosi!", "error"); }
    }
}

// ─── Groups ───────────────────────────────────────────────────────────────────

function renderGroups() {
    const container = document.getElementById('groups-container');
    if (!container) return;
    container.innerHTML = '';

    let visibleGroups = currentRole === 'teacher'
        ? groupsState.filter(g => g.teacher_name === currentUser.name)
        : groupsState;

    if (visibleGroups.length === 0) {
        container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl">Hozircha guruhlar yo\'q</div>';
        return;
    }

    visibleGroups.forEach(g => {
        let groupStudentsCount = students.filter(s => s.group_name === g.name).length;
        let actions = currentRole === 'admin' ? `
        <button onclick="event.stopPropagation(); openGroupModal(${g.id})" class="w-8 h-8 rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition"><i class="fa-solid fa-pen"></i></button>
        <button onclick="event.stopPropagation(); deleteGroup(${g.id})" class="w-8 h-8 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"><i class="fa-solid fa-trash"></i></button>` : '';

        container.innerHTML += `
        <div onclick="document.getElementById('filter-group').value='${g.name}'; navigate('students'); renderStudents();" class="glass-card p-5 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition flex flex-col justify-between cursor-pointer shadow-lg">
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center"><i class="fa-solid fa-users-rectangle"></i></div>
                    <div><h4 class="text-white font-bold text-lg">${g.name}</h4><p class="text-xs text-slate-400"><i class="fa-solid fa-chalkboard-user mr-1"></i>${g.teacher_name}</p></div>
                </div>
            </div>
            <div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-700/50">
                <div class="text-sm"><span class="text-white font-bold">${groupStudentsCount}</span> <span class="text-slate-400">ta o'quvchi</span></div>
                <div class="flex gap-2">${actions}</div>
            </div>
        </div>`;
    });
}

function openGroupModal(id = null) {
    document.getElementById('group-modal').classList.remove('hide');
    let gt = document.getElementById('group-teacher');
    gt.innerHTML = '';
    teachers.forEach(t => gt.innerHTML += `<option value="${t.name}">${t.name}</option>`);

    if (id) {
        const g = groupsState.find(x => x.id === id);
        document.getElementById('group-modal-title').innerText = "Guruhni Tahrirlash";
        document.getElementById('group-id').value = g.id;
        document.getElementById('group-name').value = g.name;
        gt.value = g.teacher_name;
    } else {
        document.getElementById('group-modal-title').innerText = "Guruh Qo'shish";
        document.getElementById('group-id').value = '';
        document.getElementById('group-name').value = '';
    }
}

async function saveGroup() {
    const name = document.getElementById('group-name').value.trim();
    let teacher = document.getElementById('group-teacher').value;
    if (currentRole === 'teacher') {
        teacher = currentUser.name;
    }
    const id = document.getElementById('group-id').value;
    if (!name) { showNotification("Guruh nomini kiriting!", "error"); return; }
    try {
        let res;
        if (id) {
            res = await fetch(API_URL + '/groups/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, teacher_name: teacher })
            });
        } else {
            res = await fetch(API_URL + '/groups', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, teacher_name: teacher })
            });
        }
        if (res.ok) {
            showNotification(id ? "Guruh yangilandi!" : "Guruh qo'shildi!", "success");
            closeModal('group-modal');
            loadData();
        } else showNotification("Xatolik!", "error");
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

async function deleteGroup(id) {
    if (confirm("Guruhni o'chirishga ishonchingiz komilmi?")) {
        try {
            await fetch(API_URL + '/groups/' + id, { method: 'DELETE' });
            showNotification("Guruh o'chirildi!", "success");
            loadData();
        } catch (e) { showNotification("Xatolik!", "error"); }
    }
}

// ─── Students ─────────────────────────────────────────────────────────────────

function renderStudents() {
    const searchQuery = document.getElementById('search-student').value.toLowerCase();
    const filterGroup = document.getElementById('filter-group').value;
    const filterTeacher = document.getElementById('filter-teacher').value;

    let filtered = currentRole === 'teacher'
        ? students.filter(s => s.teacher_name === currentUser.name)
        : students;

    filtered = filtered.filter(s => {
        const matchSearch = s.name.toLowerCase().includes(searchQuery);
        const matchGroup = !filterGroup || filterGroup === 'all' ? true : s.group_name === filterGroup;
        const matchTeacher = !filterTeacher || filterTeacher === 'all' ? true : s.teacher_name === filterTeacher;
        return matchSearch && matchGroup && matchTeacher;
    });

    const totalPages = Math.ceil(filtered.length / studentsPerPage);
    if (studentPage > totalPages) studentPage = Math.max(1, totalPages);
    const paginated = filtered.slice((studentPage - 1) * studentsPerPage, studentPage * studentsPerPage);

    const container = document.getElementById('students-container');
    container.innerHTML = '';

    if (paginated.length === 0) {
        container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl">Hozircha o\'quvchilar yo\'q</div>';
    }

    paginated.forEach(s => {
        let adminInfo = (currentRole === 'admin' || currentRole === 'teacher') ? `<div class="mt-3 p-3 rounded-lg bg-black/20 border border-white/5 text-sm"><div class="flex justify-between mb-1"><span class="text-slate-400">Login:</span><span class="font-mono text-primary font-bold">${s.login}</span></div><div class="flex justify-between"><span class="text-slate-400">Parol:</span><span class="font-mono text-emerald-400 font-bold">${s.password}</span></div></div>` : '';
        let actions = '';
        if (currentRole === 'admin') {
            actions = `
            <button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center justify-center" title="Coin berish"><i class="fa-solid fa-coins"></i></button>
            <button onclick="event.stopPropagation(); openStudentModal(${s.id})" class="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition flex items-center justify-center" title="Tahrirlash"><i class="fa-solid fa-pen"></i></button>
            <button onclick="event.stopPropagation(); deleteStudent(${s.id})" class="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition flex items-center justify-center" title="O'chirish"><i class="fa-solid fa-trash"></i></button>`;
        } else if (currentRole === 'teacher') {
            actions = `<button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="px-4 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center gap-2 text-sm font-medium"><i class="fa-solid fa-coins"></i> Coin berish</button>`;
        }

        container.innerHTML += `
        <div class="glass-card rounded-2xl p-5 hover:border-primary/50 transition cursor-pointer flex flex-col justify-between" onclick="openStudentDetailsModal(${s.id})">
            <div>
                <div class="flex items-center gap-4 mb-4">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-14 h-14 rounded-full border-2 border-primary/30 shadow-md">
                    <div><h4 class="text-white font-bold text-lg">${s.name}</h4><p class="text-amber-400 font-bold text-sm flex items-center gap-1"><i class="fa-solid fa-coins"></i> ${s.coins}</p></div>
                </div>
                <div class="space-y-2 mb-2">
                    <p class="text-xs text-slate-400 flex items-center gap-2"><i class="fa-solid fa-layer-group w-4 text-center"></i> ${s.group_name || '-'}</p>
                    <p class="text-xs text-slate-400 flex items-center gap-2"><i class="fa-solid fa-chalkboard-user w-4 text-center"></i> ${s.teacher_name || '-'}</p>
                </div>
                ${adminInfo}
            </div>
            <div class="mt-4 pt-4 border-t border-slate-700/50 flex justify-end gap-2">${actions}</div>
        </div>`;
    });

    const pag = document.getElementById('students-pagination');
    pag.innerHTML = '';
    let pBtn = (num, text, disabled, active) =>
        `<button onclick="changePage(${num})" ${disabled ? 'disabled' : ''} class="w-8 h-8 rounded flex items-center justify-center transition ${disabled ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed' : (active ? 'bg-primary text-white font-bold' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white')}">${text}</button>`;
    pag.innerHTML += pBtn(studentPage - 1, '<i class="fa-solid fa-chevron-left"></i>', studentPage <= 1, false);
    for (let i = 1; i <= totalPages; i++) pag.innerHTML += pBtn(i, i, false, i === studentPage);
    pag.innerHTML += pBtn(studentPage + 1, '<i class="fa-solid fa-chevron-right"></i>', studentPage >= totalPages || totalPages === 0, false);
    document.getElementById('students-info').innerText = `Jami: ${filtered.length} ta o'quvchi`;
}

function changePage(page) { studentPage = page; renderStudents(); }

function openStudentModal(id = null) {
    document.getElementById('student-modal').classList.remove('hide');
    if (currentRole === 'admin') {
        document.getElementById('student-teacher-wrapper').classList.remove('hide');
        let st = document.getElementById('student-teacher');
        st.innerHTML = '';
        teachers.forEach(t => st.innerHTML += `<option value="${t.name}">${t.name}</option>`);
    } else {
        document.getElementById('student-teacher-wrapper').classList.add('hide');
    }

    if (id) {
        const s = students.find(x => x.id === id);
        document.getElementById('student-modal-title').innerText = "O'quvchini Tahrirlash";
        document.getElementById('student-id').value = s.id;
        document.getElementById('student-name').value = s.name;
        document.getElementById('student-phone').value = s.phone || '';
        if (currentRole === 'admin' && s.teacher_name) {
            document.getElementById('student-teacher').value = s.teacher_name;
            filterStudentGroupsByTeacher();
        }
        document.getElementById('student-group').value = s.group_name || '';
        document.getElementById('student-login').value = s.login || '';
        document.getElementById('student-password').value = s.password || '';
    } else {
        document.getElementById('student-modal-title').innerText = "Yangi O'quvchi Qo'shish";
        document.getElementById('student-id').value = '';
        document.getElementById('student-name').value = '';
        document.getElementById('student-phone').value = '';
        if (currentRole === 'admin') filterStudentGroupsByTeacher();
        document.getElementById('student-login').value = '';
        document.getElementById('student-password').value = '';
    }
}

function filterStudentGroupsByTeacher() {
    const tName = document.getElementById('student-teacher')?.value;
    const sg = document.getElementById('student-group');
    if (!sg) return;
    sg.innerHTML = '';
    groupsState.filter(g => !tName || g.teacher_name === tName).forEach(g => {
        sg.innerHTML += `<option value="${g.name}">${g.name}</option>`;
    });
}

async function saveStudent() {
    const name = document.getElementById('student-name').value.trim();
    const login = document.getElementById('student-login').value.trim();
    const pass = document.getElementById('student-password').value.trim();
    const group = document.getElementById('student-group').value;
    const phone = document.getElementById('student-phone').value.trim();
    const id = document.getElementById('student-id').value;
    
    let teacher = '';
    if (currentRole === 'admin') {
        teacher = document.getElementById('student-teacher').value;
    } else {
        teacher = currentUser.name;
    }

    if (!name || !login || (!id && !pass)) { showNotification("Barcha majburiy maydonlarni to'ldiring!", "error"); return; }

    try {
        const body = { name, group_name: group, teacher_name: teacher, login, password: pass, role: 'student', phone };
        let res;
        if (id) {
            res = await fetch(API_URL + '/users/' + id, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        } else {
            res = await fetch(API_URL + '/users', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        }
        if (res.ok) {
            showNotification(id ? "O'quvchi yangilandi!" : "O'quvchi qo'shildi!", "success");
            closeModal('student-modal');
            loadData();
        } else {
            let err = await res.json();
            showNotification(err.detail || "Xatolik! Login band bo'lishi mumkin.", "error");
        }
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

async function deleteStudent(id) {
    if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
        try {
            await fetch(API_URL + '/users/' + id, { method: 'DELETE' });
            showNotification("O'quvchi o'chirildi!", "success");
            loadData();
        } catch (e) { showNotification("Xatolik!", "error"); }
    }
}

function openStudentDetailsModal(id) {
    const s = students.find(x => x.id === id);
    if (!s) return;
    document.getElementById('sd-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random`;
    document.getElementById('sd-name').innerText = s.name;
    document.getElementById('sd-group').innerText = s.group_name || '-';
    document.getElementById('sd-teacher').innerText = s.teacher_name || '-';
    document.getElementById('sd-phone').innerText = s.phone || 'Kiritilmagan';
    document.getElementById('sd-coins').innerText = s.coins;
    document.getElementById('student-details-modal').classList.remove('hide');
}

// ─── Teachers ─────────────────────────────────────────────────────────────────

function renderTeachers() {
    const container = document.getElementById('teachers-container');
    if (!container) return;
    container.innerHTML = '';

    if (teachers.length === 0) {
        container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl">Hozircha o\'qituvchilar yo\'q</div>';
        return;
    }

    const colors = ['bg-indigo-500/20 text-indigo-400', 'bg-rose-500/20 text-rose-400', 'bg-emerald-500/20 text-emerald-400', 'bg-blue-500/20 text-blue-400', 'bg-amber-500/20 text-amber-400'];
    const bgColors = ['bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-blue-500', 'bg-amber-500'];

    teachers.forEach((t, index) => {
        const cIdx = index % colors.length;
        const tStudents = students.filter(s => s.teacher_name === t.name).length;
        container.innerHTML += `
        <div class="glass-card rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition hover:shadow-2xl">
            <div class="absolute top-0 right-0 w-32 h-32 ${bgColors[cIdx]} opacity-10 rounded-bl-full -z-10"></div>
            <div class="flex gap-4 items-center mb-4">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random" class="w-14 h-14 rounded-2xl object-cover shadow-lg border-2 border-slate-700/50">
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <h4 class="text-lg font-bold text-white">${t.name}</h4>
                        <div class="flex items-center gap-1.5 text-amber-400 font-extrabold text-xs bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20"><i class="fa-solid fa-coins"></i> ${t.coins || 0} Coin</div>
                    </div>
                    <p class="${colors[cIdx].split(' ')[1]} text-sm font-medium"><i class="fa-solid fa-graduation-cap mr-1"></i>${t.subject || 'Soha kiritilmagan'}</p>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-2 mb-4 bg-slate-800/50 rounded-xl p-3">
                <div><p class="text-xs text-slate-500 mb-1">Telefon</p><p class="text-white text-sm">${t.phone || 'Kiritilmagan'}</p></div>
                <div><p class="text-xs text-slate-500 mb-1">O'quvchilar</p><p class="text-white text-sm">${tStudents} ta</p></div>
            </div>
            <div class="bg-slate-800/80 rounded-xl p-3 mb-4 flex justify-between items-center">
                <div><p class="text-xs text-slate-500">Login</p><p class="font-mono text-primary text-sm">${t.login}</p></div>
                <div class="w-px h-8 bg-slate-700/50"></div>
                <div><p class="text-xs text-slate-500">Parol</p><p class="font-mono text-emerald-400 text-sm">${t.password}</p></div>
            </div>
            <div class="flex gap-2">
                <button onclick="openTeacherCoinModal(${t.id})" class="px-3 py-2 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition text-xs font-bold flex items-center gap-1"><i class="fa-solid fa-coins"></i> Coin Ajratish</button>
                <button onclick="openTeacherModal(${t.id})" class="flex-1 py-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition text-xs font-bold"><i class="fa-solid fa-pen mr-1"></i> Tahrirlash</button>
                <button onclick="deleteTeacher(${t.id})" class="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition text-xs"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>`;
    });
}

function openTeacherModal(id = null) {
    document.getElementById('teacher-modal').classList.remove('hide');
    if (id) {
        const t = teachers.find(x => x.id === id);
        document.getElementById('teacher-modal-title').innerText = "O'qituvchini Tahrirlash";
        document.getElementById('teacher-id').value = t.id;
        document.getElementById('teacher-name').value = t.name;
        document.getElementById('teacher-phone').value = t.phone || '';
        document.getElementById('teacher-subject').value = t.subject || '';
        document.getElementById('teacher-login').value = t.login;
        document.getElementById('teacher-password').value = t.password;
    } else {
        document.getElementById('teacher-modal-title').innerText = "Yangi O'qituvchi Qo'shish";
        ['teacher-id','teacher-name','teacher-phone','teacher-subject','teacher-login','teacher-password'].forEach(id => document.getElementById(id).value = '');
    }
}

async function saveTeacher() {
    const name = document.getElementById('teacher-name').value.trim();
    const login = document.getElementById('teacher-login').value.trim();
    const pass = document.getElementById('teacher-password').value.trim();
    const phone = document.getElementById('teacher-phone').value.trim();
    const subject = document.getElementById('teacher-subject').value.trim();
    const id = document.getElementById('teacher-id').value;
    if (!name || !login) { showNotification("Ism va loginni kiriting!", "error"); return; }

    try {
        const body = { name, login, password: pass, role: 'teacher', phone, subject };
        let res;
        if (id) {
            res = await fetch(API_URL + '/users/' + id, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        } else {
            res = await fetch(API_URL + '/users', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        }
        if (res.ok) {
            showNotification(id ? "Ustoz yangilandi!" : "Ustoz qo'shildi!", "success");
            closeModal('teacher-modal');
            loadData();
        } else {
            let err = await res.json();
            showNotification(err.detail || "Xatolik! Login band bo'lishi mumkin.", "error");
        }
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

async function deleteTeacher(id) {
    if (confirm("Ustozni o'chirmoqchimisiz?")) {
        try {
            await fetch(API_URL + '/users/' + id, { method: 'DELETE' });
            showNotification("Ustoz o'chirildi!", "success");
            loadData();
        } catch (e) { showNotification("Xatolik!", "error"); }
    }
}

// ─── Shop ─────────────────────────────────────────────────────────────────────

function renderShop() {
    const container = document.getElementById('shop-items-container');
    if (!container) return;
    container.innerHTML = '';

    if (shopItems.length === 0) {
        container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl">Hozircha mahsulotlar yo\'q</div>';
        return;
    }

    const colors = ['bg-blue-500/20 text-blue-400', 'bg-amber-500/20 text-amber-400', 'bg-purple-500/20 text-purple-400', 'bg-emerald-500/20 text-emerald-400', 'bg-rose-500/20 text-rose-400'];

    shopItems.forEach((item, index) => {
        let imgVal = item.img || 'fa-box';
        const isUrl = imgVal.includes('http') || imgVal.includes('/') || imgVal.startsWith('data:');
        let imgHtml = isUrl
            ? `<img src="${imgVal}" class="w-full h-full object-cover rounded-xl">`
            : `<i class="fa-solid ${imgVal}"></i>`;
        // Katta ko'rish uchun click handler
        const imgClick = isUrl
            ? `onclick="openImgLightbox('${imgVal}', '${item.name.replace(/'/g, "\\'")}')"`
            : `onclick="openImgLightbox(null, '${item.name.replace(/'/g, "\\'")}')"`;
        let color = colors[index % colors.length];

        let buttons = '';
        if (currentRole === 'admin') {
            buttons = `
            <button onclick="openProductModal(${item.id})" class="flex-1 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition text-sm"><i class="fa-solid fa-pen mr-1"></i> Tahrirlash</button>
            <button onclick="deleteProduct(${item.id})" class="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition text-sm"><i class="fa-solid fa-trash"></i></button>`;
        } else if (currentRole === 'student') {
            const me = students.find(x => x.id === currentUser.id) || currentUser;
            let canBuy = me.coins >= item.price;
            buttons = `<button onclick="openBuyModal(${item.id})" ${!canBuy ? 'disabled' : ''} class="w-full py-3 rounded-lg ${canBuy ? 'btn-primary shadow-lg text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'} font-bold transition flex items-center justify-center gap-2">${canBuy ? '<i class="fa-solid fa-cart-shopping"></i> Sotib olish' : '<i class="fa-solid fa-lock"></i> Coin Yetarli Emas'}</button>`;
        }

        container.innerHTML += `
        <div class="glass-card rounded-2xl p-4 md:p-6 group hover:border-primary/50 transition flex flex-col justify-between hover:-translate-y-1 hover:shadow-2xl duration-300">
            <div>
                <div class="w-28 h-28 rounded-2xl ${color} flex items-center justify-center text-5xl mb-5 mx-auto shadow-inner cursor-pointer select-none transition-transform hover:scale-110 active:scale-95" ${imgClick} title="Katta ko'rish">${imgHtml}</div>
                <h4 class="text-xl font-bold text-white text-center mb-1">${item.name}</h4>
                <p class="text-amber-400 font-extrabold text-2xl text-center flex items-center justify-center gap-2 mb-4"><i class="fa-solid fa-coins text-amber-500"></i> ${item.price}</p>
                ${item.condition ? `<p class="text-sm text-slate-400 text-center mb-4 bg-slate-800/50 p-2 rounded-lg border border-slate-700/50"><i class="fa-solid fa-circle-info text-blue-400 mr-1"></i> ${item.condition}</p>` : ''}
            </div>
            <div class="flex gap-2">${buttons}</div>
        </div>`;
    });

    // Lightbox modal (birinchi marta render paytida qo'shiladi)
    if (!document.getElementById('img-lightbox-modal')) {
        const lb = document.createElement('div');
        lb.id = 'img-lightbox-modal';
        lb.style.cssText = 'display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);align-items:center;justify-content:center;';
        lb.innerHTML = `
            <div style="position:relative;max-width:90vw;max-height:90vh;text-align:center">
                <button onclick="closeImgLightbox()" style="position:absolute;top:-40px;right:0;background:none;border:none;color:white;font-size:28px;cursor:pointer;line-height:1">&#x2715;</button>
                <div id="lb-icon-wrap" style="display:none;width:200px;height:200px;border-radius:24px;margin:0 auto;align-items:center;justify-content:center;font-size:96px;"></div>
                <img id="lb-img" src="" alt="" style="display:none;max-width:80vw;max-height:75vh;border-radius:16px;box-shadow:0 8px 60px rgba(0,0,0,0.6);object-fit:contain;">
                <p id="lb-title" style="color:white;margin-top:16px;font-size:18px;font-weight:700;"></p>
            </div>`;
        lb.addEventListener('click', function(e){ if(e.target===lb) closeImgLightbox(); });
        document.body.appendChild(lb);
    }
}

function openImgLightbox(imgSrc, name) {
    const modal = document.getElementById('img-lightbox-modal');
    if (!modal) return;
    const lbImg = document.getElementById('lb-img');
    const lbIcon = document.getElementById('lb-icon-wrap');
    const lbTitle = document.getElementById('lb-title');

    if (imgSrc) {
        lbImg.src = imgSrc;
        lbImg.style.display = 'block';
        lbIcon.style.display = 'none';
    } else {
        lbImg.style.display = 'none';
        lbIcon.style.display = 'flex';
        lbIcon.innerHTML = `<i class="fa-solid fa-box" style="opacity:0.6"></i>`;
    }
    lbTitle.textContent = name || '';
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeImgLightbox() {
    const modal = document.getElementById('img-lightbox-modal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
}

function openProductModal(id = null) {
    document.getElementById('product-modal').classList.remove('hide');
    if (id) {
        const p = shopItems.find(x => x.id === id);
        document.getElementById('product-modal-title').innerText = "Mahsulotni Tahrirlash";
        document.getElementById('product-id').value = p.id;
        document.getElementById('product-name').value = p.name;
        document.getElementById('product-price').value = p.price;
        document.getElementById('product-img').value = p.img;
        if(document.getElementById('product-condition')) document.getElementById('product-condition').value = p.condition || '';
    } else {
        document.getElementById('product-modal-title').innerText = "Yangi Mahsulot Qo'shish";
        ['product-id','product-name','product-price','product-img','product-condition'].forEach(id => {
            if(document.getElementById(id)) document.getElementById(id).value = '';
        });
    }
}

async function saveProduct() {
    const name = document.getElementById('product-name').value.trim();
    const price = parseInt(document.getElementById('product-price').value);
    const img = document.getElementById('product-img').value || 'fa-box';
    const conditionElem = document.getElementById('product-condition');
    const condition = conditionElem ? conditionElem.value.trim() : '';
    const id = document.getElementById('product-id').value;
    if (!name || isNaN(price) || price <= 0) { showNotification("Nomi va narxini to'g'ri kiriting!", "error"); return; }

    try {
        const body = { name, price, img, condition };
        let res;
        if (id) {
            res = await fetch(API_URL + '/products/' + id, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        } else {
            res = await fetch(API_URL + '/products', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
        }
        if (res.ok) {
            showNotification(id ? "Mahsulot yangilandi!" : "Mahsulot qo'shildi!", "success");
            closeModal('product-modal');
            loadData();
        } else showNotification("Xatolik!", "error");
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

async function deleteProduct(id) {
    if (confirm("Mahsulotni o'chirmoqchimisiz?")) {
        try {
            await fetch(API_URL + '/products/' + id, { method: 'DELETE' });
            showNotification("Mahsulot o'chirildi!", "success");
            loadData();
        } catch (e) { showNotification("Xatolik!", "error"); }
    }
}

function handleProductImgUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => { document.getElementById('product-img').value = e.target.result; };
        reader.readAsDataURL(file);
    }
}

// ─── Conditions ───────────────────────────────────────────────────────────────

async function renderConditions() {
    const grid = document.getElementById('conditions-grid');
    if (!grid) return;

    if (currentRole !== 'admin') {
        grid.innerHTML = '';
        return;
    }

    if (!conditionsState || conditionsState.length === 0) {
        try {
            let res = await fetch(API_URL + '/conditions');
            if (res.ok) conditionsState = await res.json();
        } catch(e) {}
    }

    grid.innerHTML = '';

    if (!conditionsState || conditionsState.length === 0) {
        grid.innerHTML = '<div class="col-span-full p-4 text-center text-slate-500">Hozircha shartlar yo\'q</div>';
        return;
    }

    conditionsState.forEach(c => {
        grid.innerHTML += `
        <div class="bg-slate-800 rounded-xl p-5 border border-slate-700/50 hover:border-primary/50 transition relative overflow-hidden group shadow-lg">
            <div class="absolute top-0 left-0 w-1 h-full bg-primary/80"></div>
            <div class="flex justify-between items-start mb-3">
                <h4 class="text-white font-semibold text-lg line-clamp-2 pr-4 leading-tight">${c.title}</h4>
                <div class="flex gap-2">
                    <button onclick="openConditionModal(${c.id})" class="text-slate-400 hover:text-blue-400 transition bg-slate-900/50 p-2 rounded-lg" title="Tahrirlash"><i class="fa-solid fa-pen"></i></button>
                    <button onclick="deleteCondition(${c.id})" class="text-slate-400 hover:text-red-400 transition bg-slate-900/50 p-2 rounded-lg" title="O'chirish"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
            <div class="mt-4 flex items-center gap-2 bg-slate-900/50 w-fit px-3 py-1.5 rounded-lg border border-amber-500/20">
                <i class="fa-solid fa-coins text-amber-400"></i>
                <span class="text-amber-400 font-bold text-lg">+${c.amount}</span>
            </div>
        </div>`;
    });
}

function openConditionModal(id = null) {
    document.getElementById('condition-modal').classList.remove('hide');
    if (id) {
        const c = conditionsState.find(x => x.id === id);
        document.getElementById('condition-modal-title').innerText = "Shartni Tahrirlash";
        document.getElementById('condition-id').value = c.id;
        document.getElementById('condition-title').value = c.title;
        document.getElementById('condition-amount').value = c.amount;
    } else {
        document.getElementById('condition-modal-title').innerText = "Yangi Shart Qo'shish";
        document.getElementById('condition-id').value = '';
        document.getElementById('condition-title').value = '';
        document.getElementById('condition-amount').value = 50;
    }
}

async function saveCondition() {
    const title = document.getElementById('condition-title').value.trim();
    const amount = parseInt(document.getElementById('condition-amount').value);
    const id = document.getElementById('condition-id').value;

    if (!title || isNaN(amount) || amount <= 0) {
        showNotification("Shart nomi va miqdorini to'g'ri kiriting!", "error");
        return;
    }

    try {
        let res;
        if (id) {
            res = await fetch(API_URL + '/conditions/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, amount })
            });
        } else {
            res = await fetch(API_URL + '/conditions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, amount })
            });
        }
        if (res.ok) {
            showNotification(id ? "Shart yangilandi!" : "Yangi shart qo'shildi!", "success");
            closeModal('condition-modal');
            loadData();
        } else showNotification("Xatolik!", "error");
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

async function deleteCondition(id) {
    if (confirm("Rostdan ham ushbu shartni o'chirmoqchimisiz?")) {
        try {
            await fetch(API_URL + '/conditions/' + id, { method: 'DELETE' });
            showNotification("Shart o'chirildi!", "success");
            loadData();
        } catch (e) { showNotification("Xatolik!", "error"); }
    }
}

// ─── Teacher Coin Allocation (Admin side) ────────────────────────────────────

function openTeacherCoinModal(teacherId) {
    const t = teachers.find(x => x.id === teacherId);
    if (!t) return;
    document.getElementById('tc-teacher-id').value = t.id;
    document.getElementById('tc-teacher-name').innerText = t.name + " (" + (t.coins || 0) + " Coin)";
    document.getElementById('tc-amount').value = 500;
    document.getElementById('teacher-coin-modal').classList.remove('hide');
}

async function giveTeacherCoins() {
    const tId = parseInt(document.getElementById('tc-teacher-id').value);
    const amount = parseInt(document.getElementById('tc-amount').value);
    if (!amount || amount <= 0) { showNotification("Miqdorni to'g'ri kiriting!", "error"); return; }

    try {
        let res = await fetch(API_URL + '/users/' + tId + '/give-coin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount })
        });
        if (res.ok) {
            showNotification(`Ustozga +${amount} Coin ajratildi!`, "success");
            closeModal('teacher-coin-modal');
            loadData();
        } else showNotification("Xatolik yuz berdi!", "error");
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

// ─── Coin Modal (Teacher/Admin to Student) ───────────────────────────────────

async function openCoinModal(id) {
    const s = students.find(x => x.id === id);
    if (!s) return;
    document.getElementById('coin-student-id').value = s.id;
    document.getElementById('coin-student-name').innerText = s.name;

    try {
        let res = await fetch(API_URL + '/conditions');
        if (res.ok) {
            conditionsState = await res.json();
        }
    } catch(e) {
        console.error("Shartlarni yuklash xatosi:", e);
    }

    const sel = document.getElementById('coin-condition-select');
    if (sel) {
        sel.innerHTML = '<option value="">-- Shartni tanlang --</option>';
        conditionsState.forEach(c => {
            sel.innerHTML += `<option value="${c.amount}" data-title="${c.title}">${c.title} (+${c.amount} coin)</option>`;
        });
        sel.innerHTML += `<option value="other" data-title="Boshqa">Boshqa (Qo'lda kiritish)</option>`;
        
        if (conditionsState.length > 0) {
            sel.selectedIndex = 1;
            onConditionChange();
        } else {
            sel.value = "other";
            onConditionChange();
        }
    }

    const balText = document.getElementById('coin-teacher-balance-text');
    if (balText) {
        if (currentRole === 'teacher') {
            balText.innerText = `Mavjud balansingiz: ${currentUser.coins || 0} coin`;
            balText.classList.remove('hide');
        } else {
            balText.classList.add('hide');
        }
    }

    document.getElementById('coin-modal').classList.remove('hide');
}

function onConditionChange() {
    const sel = document.getElementById('coin-condition-select');
    const amountInput = document.getElementById('coin-amount');
    if (!sel || !sel.value) return;
    
    if (sel.value === 'other') {
        amountInput.disabled = false;
        amountInput.value = '';
        amountInput.focus();
    } else {
        amountInput.disabled = true;
        amountInput.value = sel.value;
    }
}

async function giveCoins() {
    const amount = parseInt(document.getElementById('coin-amount').value);
    const sId = parseInt(document.getElementById('coin-student-id').value);
    if (!amount || amount <= 0) { showNotification("Miqdorni to'g'ri kiriting!", "error"); return; }

    const sel = document.getElementById('coin-condition-select');
    const selectedOpt = sel && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
    const condTitle = selectedOpt ? (selectedOpt.getAttribute('data-title') || '') : '';

    const body = { amount };
    if (currentRole === 'teacher') {
        if (currentUser.coins < amount) {
            showNotification("Balansingizda yetarli coin mavjud emas!", "error");
            return;
        }
        body.teacher_id = currentUser.id;
    }
    if (condTitle) body.condition_title = condTitle;

    try {
        let res = await fetch(API_URL + '/users/' + sId + '/give-coin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            let data = await res.json();
            showNotification(`+${amount} Coin berildi!${condTitle ? ' (' + condTitle + ')' : ''}`, "success");
            if (currentRole === 'teacher' && data.teacher_coins !== undefined && data.teacher_coins !== null) {
                currentUser.coins = data.teacher_coins;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
            }
            closeModal('coin-modal');
            loadData();
        } else {
            let err = await res.json();
            showNotification(err.detail || "Xatolik yuz berdi!", "error");
        }
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

// ─── Buy Modal ────────────────────────────────────────────────────────────────

function openBuyModal(id) {
    buyingProductId = id;
    const item = shopItems.find(x => x.id === id);
    if (!item) return;
    document.getElementById('buy-msg').innerText = `"${item.name}" ni ${item.price} coin evaziga sotib olmoqchimisiz?`;
    document.getElementById('buy-modal').classList.remove('hide');
}

async function confirmBuy() {
    const item = shopItems.find(x => x.id === buyingProductId);
    if (!item) return;
    try {
        let res = await fetch(API_URL + '/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ student_id: currentUser.id, product_id: item.id, price: item.price })
        });
        if (res.ok) {
            showNotification("Xarid arizasi yuborildi! Admin tasdiqlashini kuting.", "success");
            closeModal('buy-modal');
            loadData();
        } else {
            let err = await res.json();
            showNotification(err.detail || "Xaridda xatolik!", "error");
        }
    } catch (e) { showNotification("Server xatosi!", "error"); }
}

// ─── Modal Utils ──────────────────────────────────────────────────────────────

function openModal(id) { document.getElementById(id).classList.remove('hide'); }
function closeModal(id) { document.getElementById(id).classList.add('hide'); }

// ─── Theme ────────────────────────────────────────────────────────────────────

const themes = ['dark', 'light', 'ocean'];
let currentTheme = localStorage.getItem('theme') || 'dark';

function cycleTheme() {
    let idx = themes.indexOf(currentTheme);
    setTheme(themes[(idx + 1) % themes.length]);
}

function setTheme(themeName) {
    currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('theme', themeName);
    const btn = document.getElementById('theme-btn');
    if (btn) {
        if (themeName === 'light') btn.innerHTML = '<i class="fa-solid fa-sun text-amber-500"></i>';
        else if (themeName === 'ocean') btn.innerHTML = '<i class="fa-solid fa-water text-cyan-400"></i>';
        else btn.innerHTML = '<i class="fa-solid fa-moon text-indigo-400"></i>';
    }
}

setTheme(currentTheme);

document.addEventListener('DOMContentLoaded', () => {
    let savedRole = localStorage.getItem('currentRole');
    let savedUser = localStorage.getItem('currentUser');
    if (savedRole && savedUser) {
        loginAs(savedRole, JSON.parse(savedUser));
    }
            let uName = u ? u.name : "Noma'lum o'quvchi";
            let uAvatar = u ? (u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=8b5cf6&color=fff`) : 'logo.jpg';
            let dateStr = new Date(o.created_at + 'Z').toLocaleString('ru-RU');

            listContainer.innerHTML += `
            <div class="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700/50 hover:bg-slate-700 transition">
                <img src="${uAvatar}" class="w-12 h-12 rounded-full object-cover ring-2 ring-slate-600">
                <div class="flex-1 min-w-0">
                    <p class="text-white font-medium text-base truncate">${uName}</p>
                    <p class="text-xs text-slate-400 mt-1"><i class="fa-regular fa-calendar-check mr-1"></i>${dateStr}</p>
                </div>
            </div>`;
        });

// в”Ђв”Ђв”Ђ Given / Received Gifts в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ

function renderGivenGifts() {
    const grid = document.getElementById('given-gifts-grid');
    if (!grid) return;
    if (currentRole !== 'admin') return;

    let approvedOrders = ordersState.filter(o => o.status === 'approved');
    
    // Group by product
    let productMap = {};
    approvedOrders.forEach(o => {
        if (!productMap[o.product_id]) {
            productMap[o.product_id] = { product_id: o.product_id, count: 0 };
        }
        productMap[o.product_id].count++;
    });

    grid.innerHTML = '';
    let hasGifts = false;

    Object.values(productMap).forEach(item => {
        let p = shopItems.find(x => x.id === item.product_id);
        if (!p) return;
        hasGifts = true;

        let imgVal = p.img || 'fa-box';
        let isUrl = imgVal.includes('http') || imgVal.includes('/') || imgVal.startsWith('data:');
        let imgHtml = isUrl 
            ? `<img src="${imgVal}" alt="${p.name}" class="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition duration-500">`
            : `<div class="w-full h-full flex items-center justify-center"><i class="fa-solid ${imgVal} text-5xl text-white/50 group-hover:scale-110 transition duration-500"></i></div>`;

        grid.innerHTML += `
        <div class="glass-card rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition duration-300 relative group shadow-lg border border-slate-700" onclick="showGiftReceivers(${p.id})">
            <div class="h-40 overflow-hidden relative bg-slate-800 p-4">
                ${imgHtml}
            </div>
            <div class="p-5 border-t border-slate-700/50 bg-slate-800/80">
                <h4 class="text-white font-bold text-lg line-clamp-2 leading-tight">${p.name}</h4>
                <div class="mt-4 flex items-center justify-between">
                    <span class="text-xs text-slate-400">Jami berilgan:</span>
                    <span class="px-3 py-1 bg-secondary/20 text-secondary font-bold rounded-lg text-sm">${item.count} ta</span>
                </div>
            </div>
        </div>`;
    });

    if (!hasGifts) {
        grid.innerHTML = `<div class="col-span-full text-center text-slate-500 py-10 text-lg">Hali hech qanday sovg'a berilmagan.</div>`;
    }
}

async function showGiftReceivers(productId) {
    let p = shopItems.find(x => x.id === productId);
    if (!p) return;

    document.getElementById('gift-receivers-title').innerText = p.name + ' olganlar';
    let listContainer = document.getElementById('gift-receivers-list');
    listContainer.innerHTML = '';

    // If users array is empty (not fetched yet), we might need to fetch it. But loadData() already fetches users if admin.
    let res = await fetch(API_URL + '/users');
    let allUsers = [];
    if (res.ok) allUsers = await res.json();

    let approvedOrders = ordersState.filter(o => o.status === 'approved' && o.product_id === productId);
    
    if (approvedOrders.length === 0) {
        listContainer.innerHTML = `<div class="text-slate-500 text-center py-4">Hali hech kim olmagan.</div>`;
    } else {
        approvedOrders.forEach(o => {
            let u = allUsers.find(user => user.id === o.student_id);
            let uName = u ? u.name : "Noma'lum o'quvchi";
            let uAvatar = u ? (u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=8b5cf6&color=fff`) : 'logo.jpg';
            let dateStr = new Date(o.created_at + 'Z').toLocaleString('ru-RU');

            listContainer.innerHTML += `
            <div class="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700/50 hover:bg-slate-700 transition">
                <img src="${uAvatar}" class="w-12 h-12 rounded-full object-cover ring-2 ring-slate-600">
                <div class="flex-1 min-w-0">
                    <p class="text-white font-medium text-base truncate">${uName}</p>
                    <p class="text-xs text-slate-400 mt-1"><i class="fa-regular fa-calendar-check mr-1"></i>${dateStr}</p>
                </div>
            </div>`;
        });
    }

    document.getElementById('gift-receivers-modal').classList.remove('hide');
}

function renderMyGifts() {
    const grid = document.getElementById('my-gifts-grid');
    if (!grid) return;
    if (currentRole !== 'student') return;

    let myApprovedOrders = ordersState.filter(o => o.student_id === currentUser.id && o.status === 'approved');
    grid.innerHTML = '';

    if (myApprovedOrders.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center text-slate-500 py-10 text-lg">Sizda hozircha olingan sovg'alar yo'q.</div>`;
        return;
    }

    myApprovedOrders.forEach(o => {
        let p = shopItems.find(x => x.id === o.product_id);
        if (!p) return;
        let dateStr = new Date(o.created_at + 'Z').toLocaleString('ru-RU');

        let imgVal = p.img || 'fa-box';
        let isUrl = imgVal.includes('http') || imgVal.includes('/') || imgVal.startsWith('data:');
        let imgHtml = isUrl 
            ? `<img src="${imgVal}" alt="${p.name}" class="max-h-full object-contain drop-shadow-lg hover:scale-110 transition duration-500">`
            : `<i class="fa-solid ${imgVal} text-5xl text-white/50 hover:scale-110 transition duration-500"></i>`;

        grid.innerHTML += `
        <div class="glass-card rounded-2xl overflow-hidden shadow-lg border border-slate-700/50 flex flex-col hover:border-green-500/50 transition duration-300">
            <div class="h-40 overflow-hidden relative bg-slate-800 flex items-center justify-center p-4">
                ${imgHtml}
            </div>
            <div class="p-5 flex-1 flex flex-col bg-slate-800/80">
                <h4 class="text-white font-bold text-lg mb-4 leading-tight">${p.name}</h4>
                <div class="mt-auto pt-4 border-t border-slate-700/50 flex justify-between items-center">
                    <span class="text-xs text-slate-400 font-medium"><i class="fa-regular fa-clock mr-1"></i>${dateStr.split(',')[0]}</span>
                    <span class="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-lg uppercase tracking-wide">Olingan</span>
                </div>
            </div>
        </div>`;
    });
}
