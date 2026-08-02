
 tailwind.config = {
 theme: {
 extend: {
 fontFamily: { sans: ['Inter', 'sans-serif'] },
 colors: { 
 primary: 'rgb(var(--color-primary) / <alpha-value>)', 
 secondary: 'rgb(var(--color-secondary) / <alpha-value>)', 
 dark: 'rgb(var(--color-dark) / <alpha-value>)', 
 darker: 'rgb(var(--color-darker) / <alpha-value>)', 
 card: 'rgb(var(--color-card) / <alpha-value>)',
 slate: {
 900: 'rgb(var(--color-slate-900) / <alpha-value>)',
 800: 'rgb(var(--color-slate-800) / <alpha-value>)',
 700: 'rgb(var(--color-slate-700) / <alpha-value>)',
 600: 'rgb(var(--color-slate-600) / <alpha-value>)',
 500: 'rgb(var(--color-slate-500) / <alpha-value>)',
 400: 'rgb(var(--color-slate-400) / <alpha-value>)',
 300: 'rgb(var(--color-slate-300) / <alpha-value>)',
 200: 'rgb(var(--color-slate-200) / <alpha-value>)',
 100: 'rgb(var(--color-slate-100) / <alpha-value>)',
 50: 'rgb(var(--color-slate-50) / <alpha-value>)',
 },
 white: 'rgb(var(--color-white) / <alpha-value>)',
 }
 }
 }
 }
 </script>
 <style>
 :root {
 --color-primary: 99, 102, 241; /* #6366f1 */
 --color-secondary: 139, 92, 246; /* #8b5cf6 */
 --color-dark: 15, 23, 42; /* #0f172a */
 --color-darker: 2, 6, 23; /* #020617 */
 --color-card: 30, 41, 59; /* #1e293b */
 
 --color-slate-900: 15, 23, 42;
 --color-slate-800: 30, 41, 59;
 --color-slate-700: 51, 65, 85;
 --color-slate-600: 71, 85, 105;
 --color-slate-500: 100, 116, 139;
 --color-slate-400: 148, 163, 184;
 --color-slate-300: 203, 213, 225;
 --color-slate-200: 226, 232, 240;
 --color-slate-100: 241, 245, 249;
 --color-slate-50: 248, 250, 252;
 
 --color-white: 255, 255, 255;
 
 --grad-primary: linear-gradient(to right, #4f46e5, #7c3aed);
 --grad-text: linear-gradient(to right, #818cf8, #c084fc);
 --glass-bg: rgba(30, 41, 59, 0.6);
 --glass-card-bg: linear-gradient(145deg, rgba(30,41,59,0.8) 0%, rgba(15,23,42,0.9) 100%);
 --glass-border: rgba(255, 255, 255, 0.05);
 --glass-shadow: rgba(0, 0, 0, 0.1);
 }

 [data-theme="light"] {
 --color-primary: 37, 99, 235; /* blue-600 */
 --color-secondary: 16, 185, 129; /* emerald-500 */
 --color-dark: 241, 245, 249; /* slate-100 */
 --color-darker: 248, 250, 252; /* slate-50 */
 --color-card: 255, 255, 255; /* white */
 
 --color-slate-900: 248, 250, 252;
 --color-slate-800: 255, 255, 255;
 --color-slate-700: 226, 232, 240;
 --color-slate-600: 203, 213, 225;
 --color-slate-500: 100, 116, 139;
 --color-slate-400: 71, 85, 105;
 --color-slate-300: 51, 65, 85;
 
 --color-white: 15, 23, 42; /* dark text */
 
 --grad-primary: linear-gradient(to right, #3b82f6, #2563eb);
 --grad-text: linear-gradient(to right, #2563eb, #4f46e5);
 --glass-bg: rgba(255, 255, 255, 0.7);
 --glass-card-bg: rgba(255, 255, 255, 0.95);
 --glass-border: rgba(0, 0, 0, 0.08);
 --glass-shadow: rgba(0, 0, 0, 0.05);
 }

 [data-theme="ocean"] {
 --color-primary: 14, 165, 233; /* sky-500 */
 --color-secondary: 6, 182, 212; /* cyan-500 */
 --color-dark: 8, 47, 73; /* sky-900 */
 --color-darker: 4, 25, 43; /* darker sky */
 --color-card: 12, 74, 110; /* sky-800 */
 
 --color-slate-900: 8, 47, 73;
 --color-slate-800: 12, 74, 110;
 --color-slate-700: 3, 105, 161;
 --color-slate-600: 2, 132, 199;
 --color-slate-500: 56, 189, 248;
 --color-slate-400: 125, 211, 252;
 --color-slate-300: 186, 230, 253;
 
 --color-white: 240, 249, 255;
 
 --grad-primary: linear-gradient(to right, #0ea5e9, #06b6d4);
 --grad-text: linear-gradient(to right, #38bdf8, #22d3ee);
 --glass-bg: rgba(12, 74, 110, 0.6);
 --glass-card-bg: linear-gradient(145deg, rgba(12,74,110,0.8) 0%, rgba(8,47,73,0.9) 100%);
 --glass-border: rgba(255, 255, 255, 0.05);
 --glass-shadow: rgba(0, 0, 0, 0.15);
 }

 body { font-family: 'Inter', sans-serif; background-color: rgb(var(--color-darker)); color: rgb(var(--color-white)); }
 select option { background-color: rgb(var(--color-slate-800)); color: rgb(var(--color-white)); }
 input, select { border: 1px solid rgb(var(--color-slate-600)) !important; }
 input:focus, select:focus { border-color: rgb(var(--color-primary)) !important; outline: none; }
 .glass { background: var(--glass-bg); backdrop-filter: blur(10px); border: none; box-shadow: 0 4px 20px var(--glass-shadow); transform: translateZ(0); will-change: transform, backdrop-filter; }
 .glass-card { background: var(--glass-card-bg); backdrop-filter: blur(10px); border: none; box-shadow: 0 8px 30px var(--glass-shadow); border-radius: 1.25rem; transform: translateZ(0); will-change: transform, backdrop-filter; }
 .text-gradient { background: var(--grad-text); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
 .coin-gradient { background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%); }
 .btn-primary { background: var(--grad-primary); transition: all 0.3s ease; }
 .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -10px rgba(99, 102, 241, 0.5); }
 .hide { display: none !important; }
 .fade-in { animation: fadeIn 0.4s ease-in-out; }
 @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
 ::-webkit-scrollbar { width: 8px; }
 ::-webkit-scrollbar-track { background: #0f172a; }
 ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
 ::-webkit-scrollbar-thumb:hover { background: #475569; }
 @media (max-width: 768px) {
 #sidebar { transform: translateX(-100%); position: absolute; height: 100%; z-index: 40; }
 #sidebar.open { transform: translateX(0); }
 }
 </style>
</head>
<body class="overflow-x-hidden">

 <!-- LOGIN SCREEN -->
 <div id="login-screen" class="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
 <div class="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
 <div class="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
 
 <div class="glass-card w-full max-w-md p-8 rounded-2xl relative z-10 fade-in text-center">
 <div class="mb-8">
 <div class="w-16 h-16 rounded-full coin-gradient flex items-center justify-center mx-auto mb-4 shadow-[0_0_15px_rgba(251,191,36,0.5)]">
 <i class="fa-solid fa-coins text-2xl text-white"></i>
 </div>
 <h1 class="text-3xl font-bold text-white mb-2">Coin <span class="text-gradient">Shop</span></h1>
 <p class="text-slate-400">Tizimga kirish uchun login va parolingizni kiriting</p>
 </div>
 
 <form onsubmit="event.preventDefault(); submitLogin();" class="space-y-5">
 <div>
 <label class="block text-sm font-medium text-slate-400 mb-1 text-left">Login</label>
 <div class="relative">
 <i class="fa-solid fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500"></i>
 <input type="text" id="login-input" required class="w-full bg-slate-800/80 text-white rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder-slate-600" placeholder="Loginni kiriting">
 </div>
 </div>
 <div>
 <label class="block text-sm font-medium text-slate-400 mb-1 text-left">Parol</label>
 <div class="relative">
 <i class="fa-solid fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500"></i>
 <input type="password" id="password-input" required class="w-full bg-slate-800/80 text-white rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder-slate-600" placeholder="Parolni kiriting">
 </div>
 </div>
 <button type="submit" class="w-full btn-primary font-bold py-3 px-6 rounded-xl text-white shadow-lg shadow-primary/30 mt-2 flex items-center justify-center gap-2">
 Kirish <i class="fa-solid fa-arrow-right"></i>
 </button>
 </form>
 <div class="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-left text-sm text-blue-400 leading-relaxed">
 <p class="font-bold mb-1"><i class="fa-solid fa-circle-info"></i> Demo Ma'lumotlar:</p>
 <ul class="list-disc list-inside space-y-1 ml-1 text-xs opacity-90">
 <li><b>Admin:</b> login: admin, parol: admin123</li>
 <li><b>O'qituvchi:</b> login: ali, parol: 123</li>
 <li><b>O'quvchi:</b> login: mrd, parol: 123</li>
 </ul>
 </div>
 </div>
 </div>

 <!-- APP LAYOUT -->
 <div id="app-layout" class="hide min-h-screen flex bg-darker">
 <!-- Sidebar -->
 <aside id="sidebar" class="w-64 glass-card flex flex-col transition-all duration-300 relative z-20">
 <div class="p-6 flex items-center justify-between gap-3">
 <div class="flex items-center gap-3">
 <div class="w-10 h-10 rounded-full coin-gradient flex items-center justify-center shadow-[0_0_10px_rgba(251,191,36,0.3)]"><i class="fa-solid fa-coins text-white"></i></div>
 <h2 class="text-xl font-bold text-white">Coin<span class="text-gradient">Shop</span></h2>
 </div>
 <button onclick="toggleSidebar()" class="md:hidden text-slate-400"><i class="fa-solid fa-xmark text-xl"></i></button>
 </div>
 <div class="p-4 flex-1">
 <p class="text-xs font-semibold text-slate-500 mb-4 uppercase tracking-wider">Menyu</p>
 <nav class="space-y-2" id="sidebar-nav">
 <!-- Nav items generated via JS depending on role -->
 </nav>
 </div>
 <div class="p-4">
 <div class="flex items-center gap-3 mb-4 px-2">
 <img src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff" class="w-10 h-10 rounded-full" id="user-avatar">
 <div class="truncate">
 <p class="text-sm font-medium text-white truncate" id="current-user-name">Foydalanuvchi</p>
 <p class="text-xs text-slate-400 capitalize truncate" id="current-user-role">Rol</p>
 </div>
 </div>
 <button onclick="logout()" class="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-300 rounded-lg transition"><i class="fa-solid fa-right-from-bracket"></i><span>Chiqish</span></button>
 </div>
 </aside>

 <!-- Main Content -->
 <main class="flex-1 flex flex-col h-screen overflow-hidden relative">
 <header class="h-16 glass flex items-center justify-between px-4 md:px-8 z-10">
 <div class="flex items-center gap-4">
 <button onclick="toggleSidebar()" class="md:hidden text-slate-400 hover:text-white"><i class="fa-solid fa-bars text-xl"></i></button>
 <h2 id="page-title" class="text-lg font-semibold text-white capitalize">Dashboard</h2>
 </div>
 <div class="flex items-center gap-4">
 <div class="flex items-center gap-2 text-white font-bold bg-slate-800 px-4 py-2 rounded-lg hide shadow-md" id="student-balance-header">
 <i class="fa-solid fa-coins text-amber-400"></i> <span id="header-coins" class="text-lg text-amber-400">0</span>
 </div>
 <button onclick="cycleTheme()" id="theme-btn" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition relative cursor-pointer hover:bg-slate-700 shadow-md">
 <i class="fa-solid fa-moon"></i>
 </button>
 <button onclick="if(currentRole === 'admin') navigate('orders')" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition relative cursor-pointer hover:bg-slate-700 shadow-md">
 <i class="fa-solid fa-bell"></i><span id="notification-dot" class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full hide shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
 </button>
 </div>
 </header>

 <div class="flex-1 overflow-y-auto p-4 md:p-8 relative z-0" id="main-content">
 
 <!-- DASHBOARD VIEW -->
 <div id="view-dashboard" class="view-section fade-in">
 <div id="dashboard-content"></div>
 </div>

 <!-- ORDERS VIEW (Arizalar) -->
 <div id="view-orders" class="view-section hide fade-in">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <h3 class="text-xl font-bold text-white">Xarid Arizalari <span class="text-sm font-normal text-slate-400 ml-2" id="orders-count"></span></h3>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="orders-container"></div>
 </div>

 <!-- GROUPS VIEW -->
 <div id="view-groups" class="view-section hide fade-in">
 <div class="glass-card rounded-2xl p-4 md:p-6">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <h3 class="text-xl font-bold text-white" id="groups-view-title">Guruhlar Ro'yxati</h3>
 <button id="btn-add-group" onclick="openGroupModal()" class="btn-primary w-full md:w-auto px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2">
 <i class="fa-solid fa-plus"></i> Yangi Guruh
 </button>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="groups-container">
 <!-- Populated dynamically -->
 </div>
 </div>
 </div>

 <!-- STUDENTS VIEW -->
 <div id="view-students" class="view-section hide fade-in">
 <div class="glass-card rounded-2xl p-4 md:p-6">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <h3 class="text-xl font-bold text-white" id="students-view-title">O'quvchilar Ro'yxati</h3>
 <button id="btn-add-student" onclick="openStudentModal()" class="btn-primary w-full md:w-auto px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2 hide">
 <i class="fa-solid fa-plus"></i> Yangi O'quvchi
 </button>
 </div>
 
 <div class="flex flex-col md:flex-row gap-4 mb-6">
 <div class="relative flex-1">
 <i class="fa-solid fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
 <input type="text" id="search-student" oninput="renderStudents()" placeholder="Ism bo'yicha qidiruv..." class="w-full bg-slate-800/50 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div class="flex gap-4 w-full md:w-auto">
 <select id="filter-group" onchange="renderStudents()" class="w-full md:w-48 bg-slate-800/50 text-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 <!-- Dynamic -->
 </select>
 <select id="filter-teacher" onchange="renderStudents()" class="w-full md:w-48 bg-slate-800/50 text-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary hide">
 <!-- Dynamic -->
 </select>
 </div>
 </div>

 <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6" id="students-container"></div>
 <div id="col-login" class="hide"></div>
 <div id="col-actions" class="hide"></div>
 <div class="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
 <p class="text-sm text-slate-400" id="students-info">Ko'rsatilmoqda...</p>
 <div class="flex gap-1" id="students-pagination"></div>
 </div>
 </div>
 </div>

 <!-- TEACHERS VIEW -->
 <div id="view-teachers" class="view-section hide fade-in">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <h3 class="text-xl font-bold text-white">Barcha O'qituvchilar</h3>
 <button onclick="openTeacherModal()" class="btn-primary w-full md:w-auto px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2">
 <i class="fa-solid fa-plus"></i> Yangi O'qituvchi
 </button>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="teachers-container"></div>
 </div>

 <!-- SHOP VIEW -->
 <div id="view-shop" class="view-section hide fade-in">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <h3 class="text-xl font-bold text-white">Magazin Mahsulotlari</h3>
 <button id="btn-add-product" onclick="openProductModal()" class="btn-primary w-full md:w-auto px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2 hide">
 <i class="fa-solid fa-plus"></i> Mahsulot Qo'shish
 </button>
 </div>
 <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6" id="shop-items-container"></div>
 </div>

 </div>
 </main>
 </div>

 <!-- MODALS -->

 <!-- Group Modal -->
 <div id="group-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-md rounded-2xl p-6 shadow-2xl fade-in">
 <h3 class="text-xl font-bold text-white mb-6" id="group-modal-title">Guruh Qo'shish</h3>
 <div class="space-y-4">
 <input type="hidden" id="group-id">
 <div>
 <label class="block text-sm text-slate-400 mb-1">Guruh Nomi</label>
 <input type="text" id="group-name" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary" placeholder="Masalan: Web Dasturlash 24-guruh">
 </div>
 <div id="group-teacher-wrapper">
 <label class="block text-sm text-slate-400 mb-1">Ustoz (Biriktirish)</label>
 <select id="group-teacher" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary"></select>
 </div>
 <div class="flex gap-3 pt-4 mt-2">
 <button onclick="closeModal('group-modal')" class="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="saveGroup()" class="flex-1 px-4 py-3 rounded-lg btn-primary text-white font-medium">Saqlash</button>
 </div>
 </div>
 </div>
 </div>

 <!-- Student Modal -->
 <div id="student-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-2xl rounded-2xl p-6 shadow-2xl fade-in">
 <h3 class="text-xl font-bold text-white mb-6" id="student-modal-title">O'quvchi Qo'shish</h3>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
 <input type="hidden" id="student-id">
 <div>
 <label class="block text-sm text-slate-400 mb-1">F.I.SH (Ism Familiya)</label>
 <input type="text" id="student-name" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Telefon Raqam</label>
 <input type="text" id="student-phone" placeholder="+998" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div id="student-teacher-wrapper" class="hide">
 <label class="block text-sm text-slate-400 mb-1">Ustoz (Tanlash)</label>
 <select id="student-teacher" onchange="filterStudentGroupsByTeacher()" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary"></select>
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Guruh (Yo'nalish)</label>
 <select id="student-group" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </select>
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Login</label>
 <input type="text" id="student-login" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Parol</label>
 <input type="text" id="student-password" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div class="col-span-1 md:col-span-2 flex gap-3 pt-4 mt-2">
 <button onclick="closeModal('student-modal')" class="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="saveStudent()" class="flex-1 px-4 py-3 rounded-lg btn-primary text-white font-medium">Saqlash</button>
 </div>
 </div>
 </div>
 </div>

 <!-- Teacher Modal -->
 <div id="teacher-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-2xl rounded-2xl p-6 shadow-2xl fade-in">
 <h3 class="text-xl font-bold text-white mb-6" id="teacher-modal-title">O'qituvchi Qo'shish</h3>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
 <input type="hidden" id="teacher-id">
 <div>
 <label class="block text-sm text-slate-400 mb-1">F.I.SH (Ism Familiya)</label>
 <input type="text" id="teacher-name" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Telefon Raqam</label>
 <input type="text" id="teacher-phone" placeholder="+998" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div class="col-span-1 md:col-span-2">
 <label class="block text-sm text-slate-400 mb-1">Mutaxassisligi (Sohasi)</label>
 <input type="text" id="teacher-subject" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Login</label>
 <input type="text" id="teacher-login" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Parol</label>
 <input type="text" id="teacher-password" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div class="col-span-1 md:col-span-2 flex gap-3 pt-4 mt-2">
 <button onclick="closeModal('teacher-modal')" class="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="saveTeacher()" class="flex-1 px-4 py-3 rounded-lg btn-primary text-white font-medium">Saqlash</button>
 </div>
 </div>
 </div>
 </div>

 <!-- Product Modal -->
 <div id="product-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-2xl rounded-2xl p-6 shadow-2xl fade-in">
 <h3 class="text-xl font-bold text-white mb-6" id="product-modal-title">Mahsulot Qo'shish</h3>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
 <input type="hidden" id="product-id">
 <div class="col-span-1 md:col-span-2">
 <label class="block text-sm text-slate-400 mb-1">Nomi</label>
 <input type="text" id="product-name" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Narxi (Coin)</label>
 <input type="number" id="product-price" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 </div>
 <div>
 <label class="block text-sm text-slate-400 mb-1">Rasm (URL, fa-icon yoki Fayl)</label>
 <div class="flex gap-2">
 <input type="text" id="product-img" placeholder="fa-gift yoki https://..." class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
 <input type="file" id="product-img-file" accept="image/*" class="w-12 h-10 text-sm text-slate-400 file:mr-2 file:py-2 file:px-2 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-indigo-600 cursor-pointer overflow-hidden opacity-0 absolute" style="width:0;height:0;" onchange="handleProductImgUpload(event)">
 <button type="button" onclick="document.getElementById('product-img-file').click()" class="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition whitespace-nowrap"><i class="fa-solid fa-upload"></i> Yuklash</button>
 </div>
 </div>
 <div class="col-span-1 md:col-span-2 flex gap-3 pt-4 mt-2">
 <button onclick="closeModal('product-modal')" class="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="saveProduct()" class="flex-1 px-4 py-3 rounded-lg btn-primary text-white font-medium">Saqlash</button>
 </div>
 </div>
 </div>
 </div>

 <!-- Give Coins Modal -->
 <div id="coin-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-sm rounded-2xl p-6 shadow-2xl fade-in text-center">
 <div class="w-16 h-16 rounded-full coin-gradient flex items-center justify-center mx-auto mb-4"><i class="fa-solid fa-coins text-2xl text-white"></i></div>
 <h3 class="text-xl font-bold text-white mb-1">Coin Berish</h3>
 <p class="text-sm text-slate-400 mb-4" id="coin-student-name">O'quvchi</p>
 <div class="space-y-4 text-left">
 <input type="hidden" id="coin-student-id">
 <div><label class="block text-sm text-slate-400 mb-1">Miqdor</label><input type="number" id="coin-amount" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary text-center text-lg font-bold" value="50"></div>
 <div class="flex gap-3 pt-2">
 <button onclick="closeModal('coin-modal')" class="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="giveCoins()" class="flex-1 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium transition">Berish</button>
 </div>
 </div>
 </div>
 </div>

 <!-- Buy Modal -->
 <div id="buy-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-sm rounded-2xl p-6 shadow-2xl fade-in text-center">
 <div class="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 text-2xl"><i class="fa-solid fa-cart-shopping"></i></div>
 <h3 class="text-xl font-bold text-white mb-2">Xarid qilish</h3>
 <p class="text-sm text-slate-300 mb-4" id="buy-msg">Rostdan ham ushbu mahsulotni sotib olmoqchimisiz?</p>
 <div class="flex gap-3">
 <button onclick="closeModal('buy-modal')" class="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Bekor qilish</button>
 <button onclick="confirmBuy()" class="flex-1 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition">Sotib olish</button>
 </div>
 </div>
 </div>

 <!-- Student Details Modal -->
 <div id="student-details-modal" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 hide flex items-center justify-center p-4">
 <div class="glass-card w-full max-w-sm rounded-2xl p-6 shadow-2xl fade-in text-center relative overflow-hidden">
 <button onclick="closeModal('student-details-modal')" class="absolute top-4 right-4 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark text-xl"></i></button>
 <div class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/30 p-1">
 <img id="sd-avatar" src="" class="w-full h-full rounded-full object-cover">
 </div>
 <h3 class="text-2xl font-bold text-white mb-1" id="sd-name">O'quvchi Nomi</h3>
 <p class="text-primary font-medium mb-4" id="sd-group">Guruh nomi</p>
 
 <div class="bg-slate-800/50 rounded-xl p-4 mb-4 text-left space-y-3">
 <div class="flex items-center gap-3"><i class="fa-solid fa-phone w-5 text-center text-slate-400"></i><div><p class="text-xs text-slate-500">Telefon</p><p class="text-white text-sm font-medium" id="sd-phone">+998</p></div></div>
 <div class="flex items-center gap-3"><i class="fa-solid fa-chalkboard-user w-5 text-center text-slate-400"></i><div><p class="text-xs text-slate-500">Ustoz</p><p class="text-white text-sm font-medium" id="sd-teacher">Ustoz nomi</p></div></div>
 <div class="flex items-center gap-3"><i class="fa-solid fa-coins w-5 text-center text-amber-400"></i><div><p class="text-xs text-slate-500">Jami Coinlar</p><p class="text-amber-400 text-sm font-bold" id="sd-coins">0</p></div></div>
 </div>
 
 <button onclick="closeModal('student-details-modal')" class="w-full py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition">Yopish</button>
 </div>
 </div>

 <!-- TOAST NOTIFICATION -->
 <div id="toast-container" class="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none"></div>

 <script>
 function showNotification(message, type = 'success') {
 const container = document.getElementById('toast-container');
 if(!container) return;
 const toast = document.createElement('div');
 
 let icon = 'fa-check-circle';
 let color = 'text-emerald-400';
 let bg = 'bg-emerald-500/10 border-emerald-500/20';
 if(type === 'error') {
 icon = 'fa-circle-exclamation';
 color = 'text-red-400';
 bg = 'bg-red-500/10 border-red-500/20';
 } else if(type === 'info') {
 icon = 'fa-info-circle';
 color = 'text-blue-400';
 bg = 'bg-blue-500/10 border-blue-500/20';
 }
 
 toast.className = `glass-card border ${bg} rounded-xl p-4 flex items-center gap-3 shadow-2xl transform transition-all duration-500 translate-y-10 opacity-0 mb-2 max-w-sm backdrop-blur-xl`;
 toast.innerHTML = `<i class="fa-solid ${icon} ${color} text-xl shrink-0"></i><p class="text-white font-medium text-sm pr-2">${message}</p>`;
 container.appendChild(toast);
 
 setTimeout(() => {
 toast.classList.remove('translate-y-10', 'opacity-0');
 }, 50);
 
 setTimeout(() => {
 toast.classList.add('opacity-0', 'translate-x-10');
 setTimeout(() => toast.remove(), 500);
 }, 3000);
 }

 // Data State
 let teachers = [
 { id: 1, name: 'Alisher Usmonov', subject: 'Web Dasturlash', login: 'alisher', password: '123' },
 { id: 2, name: 'Dilshod Rahimjonov', subject: 'Grafik Dizayn', login: 'dilshod', password: '123' },
 { id: 3, name: 'Shohrux Mamatov', subject: 'Python Back-end', login: 'shohrux', password: '123' }
 ];

 let groupsState = [
 { id: 1, name: 'Web Dasturlash', teacher: 'Alisher Usmonov' },
 { id: 2, name: 'Grafik Dizayn', teacher: 'Dilshod Rahimjonov' },
 { id: 3, name: 'Python Back-end', teacher: 'Shohrux Mamatov' }
 ];

 let students = [
 { id: 1, name: 'Ali Valiyev', group: 'Web Dasturlash', teacher: 'Alisher Usmonov', login: 'ali', password: '123', coins: 1450 },
 { id: 2, name: 'Zarina Umarova', group: 'Grafik Dizayn', teacher: 'Dilshod Rahimjonov', login: 'zari', password: '123', coins: 850 },
 { id: 3, name: 'Jasur Karimov', group: 'Python Back-end', teacher: 'Shohrux Mamatov', login: 'jas', password: '123', coins: 2100 },
 { id: 4, name: 'Madina Rustamova', group: 'Web Dasturlash', teacher: 'Alisher Usmonov', login: 'madina', password: '123', coins: 400 },
 { id: 5, name: 'Sardor Bekmurodov', group: 'Grafik Dizayn', teacher: 'Dilshod Rahimjonov', login: 'sardor', password: '123', coins: 4500 },
 { id: 6, name: 'Malika Sobirova', group: 'Web Dasturlash', teacher: 'Alisher Usmonov', login: 'malika', password: '123', coins: 3800 },
 { id: 7, name: 'Rustam Qodirov', group: 'Python Back-end', teacher: 'Shohrux Mamatov', login: 'rus', password: '123', coins: 150 },
 { id: 8, name: 'Asadbek Nurmamatov', group: 'Web Dasturlash', teacher: 'Alisher Usmonov', login: 'asad', password: '123', coins: 950 }
 ];

 let shopItems = [
 { id: 1, name: 'Kino Chipta', price: 800, img: 'fa-ticket' },
 { id: 2, name: 'Logitech Sichqoncha', price: 1200, img: 'fa-computer-mouse' },
 { id: 3, name: 'Airpods Pro', price: 3500, img: 'fa-headphones' },
 { id: 4, name: 'Smart Soat', price: 5000, img: 'fa-stopwatch' },
 { id: 5, name: 'Brandovka Kepka', price: 600, img: 'fa-hat-cowboy' },
 { id: 6, name: 'Kitob (Bestseller)', price: 900, img: 'fa-book' }
 ];

 let ordersState = [
 { id: 1, studentId: 2, studentName: 'Zarina Umarova', productId: 1, productName: 'Kino Chipta', price: 800, status: 'pending', date: '02.08.2026, 09:30' }
 ];

 let currentRole = ''; 
 let currentUser = null; 
 let studentPage = 1;
 const studentsPerPage = 5;
 let buyingProductId = null;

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
 visibleGroups = groupsState.filter(g => g.teacher === currentUser.name);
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

 function submitLogin() {
 const loginVal = document.getElementById('login-input').value.trim();
 const passVal = document.getElementById('password-input').value.trim();
 
 if(loginVal === 'admin' && passVal === 'admin123') {
 loginAs('admin', { name: 'Admin', role: 'admin' });
 return;
 }
 
 let t = teachers.find(x => x.login === loginVal && x.password === passVal);
 if(t) {
 loginAs('teacher', t);
 return;
 }
 
 let s = students.find(x => x.login === loginVal && x.password === passVal);
 if(s) {
 loginAs('student', s);
 return;
 }
 
 showNotification("Login yoki parol noto'g'ri!", "error");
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
 }

 function logout() {
 document.getElementById('app-layout').classList.add('hide');
 document.getElementById('login-screen').classList.remove('hide');
 currentRole = '';
 currentUser = null;
 }

 function setupRoleUI() {
 const nav = document.getElementById('sidebar-nav');
 nav.innerHTML = `<a href="#" onclick="navigate('dashboard')" id="nav-dashboard" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-chart-pie w-5"></i><span>Dashboard</span></a>`;
 
 document.getElementById('student-balance-header').classList.add('hide');
 document.getElementById('btn-add-student').classList.add('hide');
 document.getElementById('filter-teacher').classList.add('hide');
 document.getElementById('btn-add-product').classList.add('hide');
 document.getElementById('col-login').classList.add('hide');
 document.getElementById('col-actions').classList.add('hide');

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
 document.getElementById('col-login').classList.remove('hide');
 document.getElementById('col-actions').classList.remove('hide');
 document.getElementById('group-teacher-wrapper').classList.remove('hide');
 } else if (currentRole === 'teacher') {
 nav.innerHTML += `
 <a href="#" onclick="navigate('groups')" id="nav-groups" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-layer-group w-5"></i><span>Guruhlarim</span></a>
 <a href="#" onclick="navigate('students')" id="nav-students" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-users w-5"></i><span>O'quvchilarim</span></a>
 `;
 document.getElementById('students-view-title').innerText = "Mening O'quvchilarim";
 document.getElementById('groups-view-title').innerText = "Mening Guruhlarim";
 document.getElementById('btn-add-student').classList.remove('hide');
 document.getElementById('col-actions').classList.remove('hide');
 document.getElementById('group-teacher-wrapper').classList.add('hide');
 } else if (currentRole === 'student') {
 nav.innerHTML += `
 <a href="#" onclick="navigate('shop')" id="nav-shop" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"><i class="fa-solid fa-store w-5"></i><span>Coin Shop</span></a>
 `;
 document.getElementById('student-balance-header').classList.remove('hide');
 }

 updateSelects();
 renderAll();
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
 if(currentRole === 'student') {
 const s = students.find(x => x.id === currentUser.id);
 document.getElementById('header-coins').innerText = s.coins;
 }
 renderDashboard();
 if(currentRole === 'admin') renderOrders();
 if(currentRole !== 'student') {
 renderGroups();
 renderStudents();
 }
 if(currentRole === 'admin') renderTeachers();
 if(currentRole !== 'teacher') renderShop();
 
 updateNotification();
 }

 function updateNotification() {
 const dot = document.getElementById('notification-dot');
 if(!dot) return;
 
 if(currentRole === 'admin') {
 const pendingCount = ordersState.filter(o => o.status === 'pending').length;
 if(pendingCount > 0) {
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

 function renderDashboard() {
 const dash = document.getElementById('dashboard-content');
 dash.innerHTML = '';

 if (currentRole === 'admin') {
 dash.innerHTML = `
 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
 <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Jami O'quvchilar</p><h3 class="text-3xl font-bold text-white">${students.length}</h3></div><div class="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-xl"><i class="fa-solid fa-users"></i></div></div></div>
 <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Aylanma Coinlar</p><h3 class="text-3xl font-bold text-white">${students.reduce((a,b)=>a+b.coins,0)}</h3></div><div class="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-xl"><i class="fa-solid fa-coins"></i></div></div></div>
 <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">O'qituvchilar</p><h3 class="text-3xl font-bold text-white">${teachers.length}</h3></div><div class="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-xl"><i class="fa-solid fa-chalkboard-user"></i></div></div></div>
 <div class="glass-card p-6 rounded-2xl"><div class="flex justify-between items-start"><div><p class="text-slate-400 text-sm font-medium mb-1">Mahsulotlar</p><h3 class="text-3xl font-bold text-white">${shopItems.length}</h3></div><div class="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl"><i class="fa-solid fa-box-open"></i></div></div></div>
 </div>
 `;

 let topStudentsHtml = '';
 let topStudents = [...students].sort((a,b) => b.coins - a.coins).slice(0, 4);
 let badges = ['text-yellow-500', 'text-slate-300', 'text-orange-400', 'text-slate-500'];
 topStudents.forEach((s, i) => {
 let badgeClass = badges[i] || 'text-slate-500';
 topStudentsHtml += `
 <div class="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition">
 <div class="flex items-center gap-3">
 <div class="${badgeClass} font-bold w-4 text-center">${i+1}</div>
 <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-10 h-10 rounded-full">
 <div><p class="text-white text-sm font-medium">${s.name}</p><p class="text-slate-400 text-xs">${s.group}</p></div>
 </div>
 <div class="text-amber-400 font-bold text-sm">${s.coins} <i class="fa-solid fa-coins text-xs"></i></div>
 </div>
 `;
 });

 let recentOrdersHtml = '';
 let recentOrders = [...ordersState].reverse().slice(0, 3);
 if(recentOrders.length === 0) {
 recentOrdersHtml = '<tr><td colspan="4" class="p-4 text-slate-400 text-center">Hozircha buyurtmalar yo\'q</td></tr>';
 } else {
 recentOrders.forEach(o => {
 let statusBadge = '';
 if(o.status === 'pending') statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">Kutilmoqda</span>`;
 else if(o.status === 'approved') statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Tasdiqlandi</span>`;
 else statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">Bekor qilindi</span>`;

 recentOrdersHtml += `
 <tr class="hover:bg-slate-800/30 transition">
 <td class="py-4 flex items-center gap-3"><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(o.studentName)}&background=random" class="w-8 h-8 rounded-full"><span class="text-white font-medium">${o.studentName}</span></td>
 <td class="py-4 text-slate-300">${o.productName}</td>
 <td class="py-4 text-amber-400 font-bold"><i class="fa-solid fa-coins text-xs mr-1"></i>${o.price}</td>
 <td class="py-4">${statusBadge}</td>
 </tr>
 `;
 });
 }

 dash.innerHTML += `
 <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
 <div class="lg:col-span-2 glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <div class="flex justify-between items-center mb-6">
 <h3 class="text-lg font-bold text-white">So'nggi Xarid Arizalari</h3>
 <button onclick="navigate('orders')" class="text-sm text-primary hover:text-indigo-400 font-medium">Barchasi <i class="fa-solid fa-chevron-right ml-1 text-xs"></i></button>
 </div>
 <div class="overflow-x-auto">
 <table class="w-full text-left border-collapse">
 <thead><tr class="text-slate-400 text-sm"><th class="pb-3 font-medium">O'quvchi</th><th class="pb-3 font-medium">Mahsulot</th><th class="pb-3 font-medium">Narxi</th><th class="pb-3 font-medium">Holat</th></tr></thead>
 <tbody class="text-sm">${recentOrdersHtml}</tbody>
 </table>
 </div>
 </div>
 <div class="glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <h3 class="text-lg font-bold text-white mb-6">Top O'quvchilar</h3>
 <div class="space-y-4">${topStudentsHtml}</div>
 </div>
 </div>
 `;

 dash.innerHTML += `
 <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
 <div class="glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <h3 class="text-lg font-bold text-white mb-6">Tezkor Amallar</h3>
 <div class="grid grid-cols-2 gap-4">
 <button onclick="navigate('students'); setTimeout(openStudentModal, 100)" class="p-4 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition flex flex-col items-center justify-center gap-2 border border-blue-500/20"><i class="fa-solid fa-user-plus text-2xl"></i><span class="text-sm font-medium">O'quvchi Qo'shish</span></button>
 <button onclick="navigate('teachers'); setTimeout(openTeacherModal, 100)" class="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition flex flex-col items-center justify-center gap-2 border border-emerald-500/20"><i class="fa-solid fa-chalkboard-user text-2xl"></i><span class="text-sm font-medium">Ustoz Qo'shish</span></button>
 <button onclick="navigate('shop'); setTimeout(openProductModal, 100)" class="p-4 rounded-xl bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex flex-col items-center justify-center gap-2 border border-amber-500/20"><i class="fa-solid fa-box-open text-2xl"></i><span class="text-sm font-medium">Mahsulot Qo'shish</span></button>
 <button onclick="navigate('groups'); setTimeout(openGroupModal, 100)" class="p-4 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white transition flex flex-col items-center justify-center gap-2 border border-purple-500/20"><i class="fa-solid fa-layer-group text-2xl"></i><span class="text-sm font-medium">Guruh Qo'shish</span></button>
 </div>
 </div>
 <div class="glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <h3 class="text-lg font-bold text-white mb-6">Tizimdagi So'nggi Faolliklar</h3>
 <div class="relative border-l-2 border-slate-700/50 ml-3 pl-6 space-y-6">
 <div class="relative"><div class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-slate-900 shadow-[0_0_10px_#f59e0b]"></div><p class="text-sm text-slate-400 mb-1">5 daqiqa oldin</p><p class="text-white font-medium text-sm">Alisher Usmonov (Ustoz) Jasur Karimovga <span class="text-amber-400 font-bold">50 Coin</span> berdi.</p></div>
 <div class="relative"><div class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-slate-900 shadow-[0_0_10px_#10b981]"></div><p class="text-sm text-slate-400 mb-1">1 soat oldin</p><p class="text-white font-medium text-sm">Yangi o'quvchi <span class="text-primary font-bold">Zarina Umarova</span> tizimga kiritildi.</p></div>
 <div class="relative"><div class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-slate-900 shadow-[0_0_10px_#a855f7]"></div><p class="text-sm text-slate-400 mb-1">Kecha, 14:30</p><p class="text-white font-medium text-sm">Yangi guruh: <span class="text-purple-400 font-bold">Web Dasturlash 24</span> yaratildi.</p></div>
 </div>
 </div>
 </div>
 `;
 } else if (currentRole === 'teacher') {
 let myGroups = groupsState.filter(g => g.teacher === currentUser.name);
 let myStudents = students.filter(s => s.teacher === currentUser.name);
 
 let myTopStudents = [...myStudents].sort((a,b) => b.coins - a.coins).slice(0, 5);
 let myTopHtml = '';
 let badges = ['text-yellow-500', 'text-slate-300', 'text-orange-400', 'text-slate-500', 'text-slate-500'];
 myTopStudents.forEach((s, i) => {
 let badgeClass = badges[i] || 'text-slate-500';
 myTopHtml += `
 <div class="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition">
 <div class="flex items-center gap-3">
 <div class="${badgeClass} font-bold w-4 text-center">${i+1}</div>
 <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-10 h-10 rounded-full">
 <div><p class="text-white text-sm font-medium">${s.name}</p><p class="text-slate-400 text-xs">${s.group}</p></div>
 </div>
 <div class="text-amber-400 font-bold text-sm">${s.coins} <i class="fa-solid fa-coins text-xs"></i></div>
 </div>
 `;
 });

 let myGroupsStatsHtml = '';
 myGroups.forEach(g => {
 let gStudents = myStudents.filter(s => s.group === g.name);
 let gCoins = gStudents.reduce((a,b) => a+b.coins, 0);
 myGroupsStatsHtml += `
 <div class="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition">
 <div class="flex items-center gap-3">
 <div class="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center"><i class="fa-solid fa-users-rectangle"></i></div>
 <div><h4 class="text-white font-bold text-sm">${g.name}</h4><p class="text-slate-400 text-xs">${gStudents.length} ta o'quvchi</p></div>
 </div>
 <div class="text-amber-400 font-bold text-sm">${gCoins} <i class="fa-solid fa-coins text-xs"></i></div>
 </div>
 `;
 });

 dash.innerHTML = `
 <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl relative overflow-hidden">
 <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-emerald-500/20 rounded-full blur-2xl opacity-20"></div>
 <div class="flex justify-between items-center mb-8 relative z-10">
 <div><h2 class="text-3xl font-bold text-white mb-2">Salom, ${currentUser.name}! <i class="fa-solid fa-chalkboard-user text-emerald-400"></i></h2><p class="text-slate-400">Sizning umumiy ustozlik statistikangiz va ilg'or o'quvchilaringiz ro'yxati.</p></div>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
 <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Guruhlarim</p><i class="fa-solid fa-layer-group text-xl text-emerald-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myGroups.length} <span class="text-sm font-normal text-slate-500">ta guruh</span></h3></div>
 <div class="glass-card p-6 rounded-2xl border-t-4 border-blue-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">O'quvchilarim</p><i class="fa-solid fa-users text-xl text-blue-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myStudents.length} <span class="text-sm font-normal text-slate-500">ta o'quvchi</span></h3></div>
 <div class="glass-card p-6 rounded-2xl border-t-4 border-amber-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Jami Coinlar</p><i class="fa-solid fa-coins text-xl text-amber-500/50"></i></div><h3 class="text-4xl font-bold text-white">${myStudents.reduce((a,b)=>a+b.coins,0)}</h3></div>
 </div>
 </div>
 <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
 <div class="glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <h3 class="text-lg font-bold text-white mb-6">Mening Top O'quvchilarim <i class="fa-solid fa-trophy text-yellow-500 ml-2"></i></h3>
 <div class="space-y-4">${myTopHtml || '<p class="text-slate-400 text-sm">Hozircha o\'quvchilar yo\'q</p>'}</div>
 </div>
 <div class="glass-card rounded-2xl p-6 shadow-lg hover:shadow-primary/10 transition">
 <h3 class="text-lg font-bold text-white mb-6">Guruhlar Kesimida Statistika <i class="fa-solid fa-chart-pie text-blue-400 ml-2"></i></h3>
 <div class="space-y-4">${myGroupsStatsHtml || '<p class="text-slate-400 text-sm">Hozircha guruhlar yo\'q</p>'}</div>
 </div>
 </div>
 `;
 } else if (currentRole === 'student') {
 let me = students.find(s => s.id === currentUser.id);
 let allSorted = [...students].sort((a,b) => b.coins - a.coins);
 let myGlobalRank = allSorted.findIndex(s => s.id === me.id) + 1;
 let groupSorted = students.filter(s => s.group === me.group).sort((a,b) => b.coins - a.coins);
 let myGroupRank = groupSorted.findIndex(s => s.id === me.id) + 1;
 let teacherSorted = students.filter(s => s.teacher === me.teacher).sort((a,b) => b.coins - a.coins);
 let myTeacherRank = teacherSorted.findIndex(s => s.id === me.id) + 1;

 let globPct = Math.max(10, ((students.length - myGlobalRank + 1) / students.length) * 100);
 let grpPct = Math.max(10, ((groupSorted.length - myGroupRank + 1) / groupSorted.length) * 100);
 let tchrPct = Math.max(10, ((teacherSorted.length - myTeacherRank + 1) / teacherSorted.length) * 100);

 dash.innerHTML = `
 <div class="mb-8 p-8 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl relative overflow-hidden">
 <div class="absolute right-[-5%] top-[-20%] w-64 h-64 bg-primary/20 rounded-full blur-2xl opacity-20"></div>
 <div class="flex justify-between items-center mb-8 relative z-10">
 <div><h2 class="text-3xl font-bold text-white mb-2">Salom, ${me.name}! <i class="fa-solid fa-hand-wave text-amber-300"></i></h2><p class="text-slate-400">Sizning umumiy balansingiz va reyting natijalaringiz diagrammasi.</p></div>
 <div class="text-right"><p class="text-slate-400 text-sm mb-1">Jami balansingiz</p><p class="text-4xl font-bold text-amber-400"><i class="fa-solid fa-coins text-2xl mr-2"></i>${me.coins}</p></div>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
 <div class="glass-card p-6 rounded-2xl border-t-4 border-primary shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Markaz bo'yicha</p><i class="fa-solid fa-trophy text-xl text-primary/50"></i></div><h3 class="text-4xl font-bold text-white mb-4">#${myGlobalRank} <span class="text-sm font-normal text-slate-500">/ ${students.length} ta o'quvchi</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-blue-500 to-primary h-3 rounded-full" style="width: ${globPct}%"></div></div></div>
 <div class="glass-card p-6 rounded-2xl border-t-4 border-secondary shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Guruh bo'yicha</p><i class="fa-solid fa-layer-group text-xl text-secondary/50"></i></div><h3 class="text-4xl font-bold text-white mb-4">#${myGroupRank} <span class="text-sm font-normal text-slate-500">/ ${groupSorted.length} ta o'quvchi</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-purple-500 to-secondary h-3 rounded-full" style="width: ${grpPct}%"></div></div></div>
 <div class="glass-card p-6 rounded-2xl border-t-4 border-emerald-500 shadow-lg"><div class="flex justify-between items-center mb-4"><p class="text-slate-300 font-medium">Ustozingiz bo'yicha</p><i class="fa-solid fa-chalkboard-user text-xl text-emerald-500/50"></i></div><h3 class="text-4xl font-bold text-white mb-4">#${myTeacherRank} <span class="text-sm font-normal text-slate-500">/ ${teacherSorted.length} ta o'quvchi</span></h3><div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden"><div class="bg-gradient-to-r from-teal-400 to-emerald-500 h-3 rounded-full" style="width: ${tchrPct}%"></div></div></div>
 </div>
 </div>
 `;
 }
 }

 // Orders View
 function renderOrders() {
 const container = document.getElementById('orders-container');
 const countLabel = document.getElementById('orders-count');
 if(!container) return;
 container.innerHTML = '';
 
 let sortedOrders = [...ordersState].reverse();
 if(countLabel) countLabel.innerText = `(${sortedOrders.length} ta)`;
 if(sortedOrders.length === 0) {
 container.innerHTML = '<div class="col-span-full py-12 text-center text-slate-400 glass-card rounded-2xl border-dashed">Hozircha arizalar yo\'q</div>';
 return;
 }

 sortedOrders.forEach(o => {
 let statusBadge = '';
 let actions = '';
 
 const pObj = shopItems.find(x => x.id === o.productId) || { img: 'fa-box' };
 let pImg = pObj.img.includes('http') || pObj.img.includes('/') ? `<img src="${pObj.img}" class="w-full h-full object-cover">` : `<i class="fa-solid ${pObj.img} text-3xl"></i>`;

 if(o.status === 'pending') {
 statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1 w-max shadow-sm"><i class="fa-solid fa-clock"></i> Kutilmoqda</span>`;
 actions = `
 <div class="grid grid-cols-2 gap-2 mt-4 pt-4">
 <button onclick="approveOrder(${o.id})" class="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white transition font-bold shadow-lg shadow-emerald-500/20 text-sm"><i class="fa-solid fa-check"></i> Tasdiqlash</button>
 <button onclick="cancelOrder(${o.id})" class="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition font-bold text-sm"><i class="fa-solid fa-xmark"></i> Bekor qilish</button>
 </div>
 `;
 } else if(o.status === 'approved') {
 statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1 w-max"><i class="fa-solid fa-check"></i> Tasdiqlandi</span>`;
 } else if(o.status === 'cancelled') {
 statusBadge = `<span class="px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1 w-max"><i class="fa-solid fa-xmark"></i> Bekor qilindi</span>`;
 }

 container.innerHTML += `
 <div class="glass-card rounded-2xl p-5 border-t-4 ${o.status === 'pending' ? 'border-amber-400' : (o.status === 'approved' ? 'border-emerald-500' : 'border-red-500')} flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 transition duration-300">
 <div class="absolute -right-10 -top-10 w-40 h-40 bg-slate-800/50 rounded-full blur-2xl -z-10 group-hover:bg-slate-700/50 transition"></div>
 <div>
 <div class="flex justify-between items-start mb-5">
 <div class="flex items-center gap-3">
 <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(o.studentName)}&background=random" class="w-12 h-12 rounded-full border-2 border-slate-700 shadow-md">
 <div>
 <p class="text-white font-bold">${o.studentName}</p>
 <p class="text-xs text-slate-400 font-medium"><i class="fa-solid fa-calendar-alt mr-1"></i>${o.date}</p>
 </div>
 </div>
 ${statusBadge}
 </div>
 
 <div class="bg-slate-800/80 rounded-xl p-3 flex gap-4 items-center shadow-inner">
 <div class="w-16 h-16 rounded-xl bg-slate-700 flex items-center justify-center text-slate-400 overflow-hidden shrink-0 shadow-sm">${pImg}</div>
 <div>
 <p class="text-slate-400 text-xs mb-1 font-medium">Xarid mahsuloti:</p>
 <p class="text-white font-bold leading-tight">${o.productName}</p>
 <p class="text-amber-400 font-extrabold mt-1 text-lg"><i class="fa-solid fa-coins text-sm mr-1"></i>${o.price}</p>
 </div>
 </div>
 </div>
 ${actions}
 </div>
 `;
 });
 }

 function approveOrder(id) {
 if(confirm("Ushbu xaridni tasdiqlaysizmi? O'quvchiga tovar yetkazilgan bo'lishi kerak.")) {
 const idx = ordersState.findIndex(o => o.id === id);
 ordersState[idx].status = 'approved';
 showNotification("Ajoyib! Xarid tasdiqlandi va mahsulot topshirildi.", "success");
 renderAll();
 }
 }

 function cancelOrder(id) {
 if(confirm("Ushbu xaridni bekor qilib, o'quvchiga coinlarini qaytarib berasizmi?")) {
 const idx = ordersState.findIndex(o => o.id === id);
 const order = ordersState[idx];
 
 // Refund student
 const studentIdx = students.findIndex(s => s.id === order.studentId);
 if(studentIdx !== -1) {
 students[studentIdx].coins += order.price;
 }
 
 order.status = 'cancelled';
 showNotification("Xarid bekor qilindi. Coinlar o'quvchiga qaytarildi.", "info");
 renderAll();
 }
 }

 // Groups View
 function renderGroups() {
 const container = document.getElementById('groups-container');
 container.innerHTML = '';
 
 let visibleGroups = groupsState;
 if (currentRole === 'teacher') {
 visibleGroups = groupsState.filter(g => g.teacher === currentUser.name);
 }

 visibleGroups.forEach(g => {
 let groupStudentsCount = students.filter(s => s.group === g.name).length;
 let actions = '';
 
 actions = `
 <button onclick="event.stopPropagation(); openGroupModal(${g.id})" class="w-8 h-8 rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition"><i class="fa-solid fa-pen"></i></button>
 <button onclick="event.stopPropagation(); deleteGroup(${g.id})" class="w-8 h-8 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"><i class="fa-solid fa-trash"></i></button>
 `;

 container.innerHTML += `
 <div onclick="document.getElementById('filter-group').value='${g.name}'; navigate('students'); renderStudents();" class="glass-card p-5 rounded-2xl hover:border-primary/30 transition flex flex-col justify-between cursor-pointer group-card">
 <div class="flex items-start justify-between mb-4">
 <div class="flex items-center gap-3">
 <div class="w-10 h-10 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center"><i class="fa-solid fa-users-rectangle"></i></div>
 <div>
 <h4 class="text-white font-bold text-lg">${g.name}</h4>
 <p class="text-xs text-slate-400"><i class="fa-solid fa-chalkboard-user mr-1"></i>${g.teacher}</p>
 </div>
 </div>
 </div>
 <div class="flex items-center justify-between mt-4 pt-4">
 <div class="text-sm"><span class="text-white font-bold">${groupStudentsCount}</span> <span class="text-slate-400">ta o'quvchi</span></div>
 <div class="flex gap-2">${actions}</div>
 </div>
 </div>
 `;
 });
 }

 // Students Table
 function renderStudents() {
 const searchQuery = document.getElementById('search-student').value.toLowerCase();
 const filterGroup = document.getElementById('filter-group').value;
 const filterTeacher = document.getElementById('filter-teacher').value;

 let filtered = students;
 if(currentRole === 'teacher') {
 filtered = students.filter(s => s.teacher === currentUser.name);
 }

 filtered = filtered.filter(s => {
 const matchSearch = s.name.toLowerCase().includes(searchQuery);
 const matchGroup = (!filterGroup || filterGroup === 'all') ? true : s.group === filterGroup;
 const matchTeacher = (!filterTeacher || filterTeacher === 'all') ? true : s.teacher === filterTeacher;
 return matchSearch && matchGroup && matchTeacher;
 });

 const totalPages = Math.ceil(filtered.length / studentsPerPage);
 if (studentPage > totalPages) studentPage = Math.max(1, totalPages);
 const start = (studentPage - 1) * studentsPerPage;
 const paginated = filtered.slice(start, start + studentsPerPage);

 const container = document.getElementById('students-container');
 container.innerHTML = '';
 paginated.forEach(s => {
 let adminInfo = currentRole === 'admin' ? `<div class="mt-4 p-3 rounded-lg bg-black/20 border border-white/5 text-sm"><div class="flex justify-between mb-1"><span class="text-slate-400">Login:</span> <span class="font-mono text-primary font-bold">${s.login}</span></div><div class="flex justify-between"><span class="text-slate-400">Parol:</span> <span class="font-mono text-emerald-400 font-bold">${s.password}</span></div></div>` : '';

 let actions = '';
 if (currentRole === 'admin') {
 actions = `
 <button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center justify-center" title="Coin berish"><i class="fa-solid fa-coins"></i></button>
 <button onclick="event.stopPropagation(); openStudentModal(${s.id})" class="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition flex items-center justify-center" title="Tahrirlash"><i class="fa-solid fa-pen"></i></button>
 <button onclick="event.stopPropagation(); deleteStudent(${s.id})" class="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition flex items-center justify-center" title="O'chirish"><i class="fa-solid fa-trash"></i></button>
 `;
 } else if (currentRole === 'teacher') {
 actions = `
 <button onclick="event.stopPropagation(); openCoinModal(${s.id})" class="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white transition flex items-center justify-center w-full" title="Coin berish"><i class="fa-solid fa-coins mr-2"></i> Coin berish</button>
 `;
 }

 container.innerHTML += `
 <div class="glass-card rounded-2xl p-5 hover:border-primary/50 transition cursor-pointer group-card flex flex-col justify-between" onclick="openStudentDetailsModal(${s.id})">
 <div>
 <div class="flex items-center gap-4 mb-4">
 <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random" class="w-14 h-14 rounded-full border-2 border-primary/30 shadow-md">
 <div>
 <h4 class="text-white font-bold text-lg">${s.name}</h4>
 <p class="text-amber-400 font-bold text-sm flex items-center gap-1"><i class="fa-solid fa-coins"></i> ${s.coins}</p>
 </div>
 </div>
 <div class="space-y-2 mb-2">
 <p class="text-xs text-slate-400 flex items-center gap-2"><i class="fa-solid fa-layer-group w-4 text-center"></i> ${s.group}</p>
 <p class="text-xs text-slate-400 flex items-center gap-2"><i class="fa-solid fa-chalkboard-user w-4 text-center"></i> ${s.teacher}</p>
 </div>
 ${adminInfo}
 </div>
 <div class="mt-4 pt-4 flex justify-end gap-2">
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
 if(!container) return;
 container.innerHTML = '';
 teachers.forEach((t, index) => {
 const colors = ['bg-indigo-500/20 text-indigo-400', 'bg-rose-500/20 text-rose-400', 'bg-emerald-500/20 text-emerald-400', 'bg-blue-500/20 text-blue-400', 'bg-amber-500/20 text-amber-400'];
 const bgColors = ['bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-blue-500', 'bg-amber-500'];
 const cIdx = index % colors.length;
 const c1 = colors[cIdx];
 const c2 = bgColors[cIdx];

 const tStudents = students.filter(s => s.teacher === t.name).length;
 
 container.innerHTML += `
 <div class="glass-card rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition hover:shadow-2xl hover:shadow-${c2.split('-')[1]}-500/20">
 <div class="absolute top-0 right-0 w-32 h-32 ${c2} opacity-10 rounded-bl-full -z-10 group-hover:scale-110 transition duration-500"></div>
 <div class="flex items-start justify-between mb-4">
 <div class="flex gap-4 items-center">
 <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random" class="w-14 h-14 rounded-2xl object-cover shadow-lg border-2 border-slate-700/50">
 <div>
 <h4 class="text-lg font-bold text-white">${t.name}</h4>
 <p class="${c1.split(' ')[1]} text-sm font-medium"><i class="fa-solid fa-graduation-cap mr-1"></i>${t.subject}</p>
 </div>
 </div>
 </div>
 <div class="grid grid-cols-2 gap-2 mb-4 bg-slate-800/50 rounded-xl p-3">
 <div><p class="text-xs text-slate-500 mb-1">Telefon</p><p class="text-white text-sm"><i class="fa-solid fa-phone text-slate-400 text-xs mr-1"></i>${t.phone || 'Kiritilmagan'}</p></div>
 <div><p class="text-xs text-slate-500 mb-1">O'quvchilar</p><p class="text-white text-sm"><i class="fa-solid fa-users text-slate-400 text-xs mr-1"></i>${tStudents} ta</p></div>
 </div>
 <div class="bg-slate-800/80 rounded-xl p-3 mb-4 flex justify-between items-center">
 <div><p class="text-xs text-slate-500">Login</p><p class="font-mono text-primary text-sm">${t.login}</p></div>
 <div class="w-px h-8 bg-slate-700/50"></div>
 <div><p class="text-xs text-slate-500">Parol</p><p class="font-mono text-emerald-400 text-sm">${t.password}</p></div>
 </div>
 <div class="flex gap-2">
 <button onclick="openTeacherModal(${t.id})" class="flex-1 py-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition text-sm font-bold"><i class="fa-solid fa-pen mr-1"></i> Tahrirlash</button>
 <button onclick="deleteTeacher(${t.id})" class="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition text-sm"><i class="fa-solid fa-trash"></i></button>
 </div>
 </div>
 `;
 });
 }

 // Shop Render
 function renderShop() {
 const container = document.getElementById('shop-items-container');
 container.innerHTML = '';
 const colors = ['bg-blue-500/20 text-blue-400', 'bg-amber-500/20 text-amber-400', 'bg-purple-500/20 text-purple-400', 'bg-emerald-500/20 text-emerald-400', 'bg-rose-500/20 text-rose-400'];
 
 shopItems.forEach((item, index) => {
 let imgHtml = item.img.includes('http') || item.img.includes('/') ? `<img src="${item.img}" class="w-full h-full object-cover rounded-xl">` : `<i class="fa-solid ${item.img}"></i>`;
 let color = colors[index % colors.length];

 let buttons = '';
 if(currentRole === 'admin') {
 buttons = `
 <button onclick="openProductModal(${item.id})" class="flex-1 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition"><i class="fa-solid fa-pen"></i> Tahrirlash</button>
 <button onclick="deleteProduct(${item.id})" class="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"><i class="fa-solid fa-trash"></i></button>
 `;
 } else if(currentRole === 'student') {
 const s = students.find(x => x.id === currentUser.id);
 let canBuy = s.coins >= item.price;
 buttons = `
 <button onclick="openBuyModal(${item.id})" ${!canBuy ? 'disabled' : ''} class="w-full py-3 rounded-lg ${canBuy ? 'btn-primary shadow-lg shadow-primary/30 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'} font-bold transition flex items-center justify-center gap-2">
 ${canBuy ? '<i class="fa-solid fa-cart-shopping"></i> Sotib olish' : '<i class="fa-solid fa-lock"></i> Coin Yetarli Emas'}
 </button>
 `;
 }

 container.innerHTML += `
 <div class="glass-card rounded-2xl p-4 md:p-6 group hover:border-primary/50 transition relative overflow-hidden flex flex-col justify-between h-full hover:transform hover:-translate-y-1 hover:shadow-2xl">
 <div>
 <div class="w-16 h-16 rounded-xl ${color} flex items-center justify-center text-3xl mb-6 mx-auto shadow-inner">${imgHtml}</div>
 <h4 class="text-xl font-bold text-white mb-2 text-center leading-tight">${item.name}</h4>
 <p class="text-amber-400 font-bold text-2xl mb-6 text-center"><i class="fa-solid fa-coins text-lg mr-1"></i>${item.price}</p>
 </div>
 <div class="flex gap-2 mt-auto w-full">${buttons}</div>
 </div>
 `;
 });
 }

 function openBuyModal(id) {
 buyingProductId = id;
 const p = shopItems.find(x => x.id === id);
 document.getElementById('buy-msg').innerHTML = `Siz haqiqatdan ham <b>${p.name}</b> mahsulotini <br><span class="text-amber-400 font-bold text-xl">${p.price} coin</span> evaziga xarid qilmoqchimisiz?`;
 document.getElementById('buy-modal').classList.remove('hide');
 }

 function confirmBuy() {
 if(buyingProductId && currentRole === 'student') {
 const p = shopItems.find(x => x.id === buyingProductId);
 const s = students.find(x => x.id === currentUser.id);
 if(s.coins >= p.price) {
 s.coins -= p.price;
 
 const d = new Date();
 const dateStr = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth()+1).padStart(2, '0') + '.' + d.getFullYear() + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
 
 ordersState.push({
 id: Date.now(),
 studentId: s.id,
 studentName: s.name,
 productId: p.id,
 productName: p.name,
 price: p.price,
 status: 'pending',
 date: dateStr
 });

 closeModal('buy-modal');
 showNotification('Arizangiz yuborildi! Admin tasdiqlashini kuting.', 'success');
 renderAll();
 }
 }
 }

 function closeModal(id) { document.getElementById(id).classList.add('hide'); }

 // Group CRUD
 function openGroupModal(id = null) {
 document.getElementById('group-modal').classList.remove('hide');
 if(id) {
 const g = groupsState.find(x => x.id === id);
 document.getElementById('group-modal-title').innerText = "Guruhni Tahrirlash";
 document.getElementById('group-id').value = g.id;
 document.getElementById('group-name').value = g.name;
 if(currentRole === 'admin') document.getElementById('group-teacher').value = g.teacher;
 } else {
 document.getElementById('group-modal-title').innerText = "Yangi Guruh Qo'shish";
 document.getElementById('group-id').value = '';
 document.getElementById('group-name').value = '';
 if(currentRole === 'admin') document.getElementById('group-teacher').selectedIndex = 0;
 }
 }
 function saveGroup() {
 const id = document.getElementById('group-id').value;
 const name = document.getElementById('group-name').value;
 if(!name) return;
 const teacher = currentRole === 'admin' ? document.getElementById('group-teacher').value : currentUser.name;

 if(id) {
 const idx = groupsState.findIndex(x => x.id == id);
 groupsState[idx] = { ...groupsState[idx], name, teacher };
 } else {
 groupsState.push({ id: Date.now(), name, teacher });
 }
 updateSelects();
 closeModal('group-modal');
 renderAll();
 }
 function deleteGroup(id) {
 if(confirm("Guruhni o'chirasizmi? (Ichidagi o'quvchilar qoladi)")) {
 groupsState = groupsState.filter(x => x.id !== id);
 updateSelects();
 renderAll();
 }
 }

 // Student CRUD
 function filterStudentGroupsByTeacher() {
 let tName = document.getElementById('student-teacher').value;
 let sg = document.getElementById('student-group');
 sg.innerHTML = '';
 groupsState.filter(g => g.teacher === tName).forEach(g => {
 sg.innerHTML += `<option value="${g.name}">${g.name}</option>`;
 });
 }

 function openStudentDetailsModal(id) {
 const s = students.find(x => x.id === id);
 document.getElementById('sd-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random`;
 document.getElementById('sd-name').innerText = s.name;
 document.getElementById('sd-group').innerText = s.group;
 document.getElementById('sd-teacher').innerText = s.teacher;
 document.getElementById('sd-phone').innerText = s.phone || 'Kiritilmagan';
 document.getElementById('sd-coins').innerText = s.coins;
 document.getElementById('student-details-modal').classList.remove('hide');
 }

 function handleProductImgUpload(event) {
 const file = event.target.files[0];
 if(file) {
 const reader = new FileReader();
 reader.onload = (e) => {
 document.getElementById('product-img').value = e.target.result;
 };
 reader.readAsDataURL(file);
 }
 }

 function openStudentModal(id = null) {
 document.getElementById('student-modal').classList.remove('hide');
 
 if(currentRole === 'admin') {
 document.getElementById('student-teacher-wrapper').classList.remove('hide');
 let st = document.getElementById('student-teacher');
 let currentT = st.value;
 st.innerHTML = '';
 teachers.forEach(t => st.innerHTML += `<option value="${t.name}">${t.name}</option>`);
 if(currentT && teachers.find(t=>t.name===currentT)) st.value = currentT;
 } else {
 document.getElementById('student-teacher-wrapper').classList.add('hide');
 }

 if(id) {
 const s = students.find(x => x.id === id);
 document.getElementById('student-modal-title').innerText = "O'quvchini Tahrirlash";
 document.getElementById('student-id').value = s.id;
 document.getElementById('student-name').value = s.name;
 document.getElementById('student-phone').value = s.phone || '';
 
 if(currentRole === 'admin') {
 document.getElementById('student-teacher').value = s.teacher;
 filterStudentGroupsByTeacher();
 }
 
 document.getElementById('student-group').value = s.group;
 document.getElementById('student-login').value = s.login || '';
 document.getElementById('student-password').value = s.password || '';
 } else {
 document.getElementById('student-modal-title').innerText = "Yangi O'quvchi Qo'shish";
 document.getElementById('student-id').value = '';
 document.getElementById('student-name').value = '';
 document.getElementById('student-phone').value = '';
 if(currentRole === 'admin') filterStudentGroupsByTeacher();
 if(document.getElementById('student-group').options.length > 0) document.getElementById('student-group').selectedIndex = 0;
 document.getElementById('student-login').value = '';
 document.getElementById('student-password').value = '';
 }
 }
 function saveStudent() { 
 const id = document.getElementById('student-id').value;
 const groupName = document.getElementById('student-group').value;
 const groupObj = groupsState.find(g => g.name === groupName);
 if(!groupObj) return showNotification('Iltimos, guruhni tanlang!', 'error');
 
 const teacherName = groupObj.teacher;

 const data = {
 name: document.getElementById('student-name').value,
 phone: document.getElementById('student-phone').value,
 group: groupName,
 teacher: teacherName,
 login: document.getElementById('student-login').value,
 password: document.getElementById('student-password').value
 };
 if(id) {
 const idx = students.findIndex(x => x.id == id);
 students[idx] = { ...students[idx], ...data };
 } else {
 students.push({ id: Date.now(), coins: 0, ...data });
 }
 closeModal('student-modal');
 renderAll();
 }
 function deleteStudent(id) {
 if(confirm("Rostdan ham o'chirasizmi?")) { students = students.filter(x => x.id !== id); renderAll(); }
 }
 
 // Teacher CRUD
 function openTeacherModal(id = null) {
 document.getElementById('teacher-modal').classList.remove('hide');
 if(id) {
 const t = teachers.find(x => x.id === id);
 document.getElementById('teacher-modal-title').innerText = "O'qituvchini Tahrirlash";
 document.getElementById('teacher-id').value = t.id;
 document.getElementById('teacher-name').value = t.name;
 document.getElementById('teacher-phone').value = t.phone || '';
 document.getElementById('teacher-subject').value = t.subject;
 document.getElementById('teacher-login').value = t.login;
 document.getElementById('teacher-password').value = t.password;
 } else {
 document.getElementById('teacher-modal-title').innerText = "Yangi O'qituvchi Qo'shish";
 document.getElementById('teacher-id').value = '';
 document.getElementById('teacher-name').value = '';
 document.getElementById('teacher-phone').value = '';
 document.getElementById('teacher-subject').value = '';
 document.getElementById('teacher-login').value = '';
 document.getElementById('teacher-password').value = '';
 }
 }
 function saveTeacher() { 
 const id = document.getElementById('teacher-id').value;
 const data = {
 name: document.getElementById('teacher-name').value,
 phone: document.getElementById('teacher-phone').value,
 subject: document.getElementById('teacher-subject').value,
 login: document.getElementById('teacher-login').value,
 password: document.getElementById('teacher-password').value
 };
 if(id) {
 const idx = teachers.findIndex(x => x.id == id);
 teachers[idx] = { ...teachers[idx], ...data };
 } else {
 teachers.push({ id: Date.now(), ...data });
 }
 updateSelects();
 closeModal('teacher-modal');
 renderAll();
 }
 function deleteTeacher(id) {
 if(confirm("Rostdan ham o'chirasizmi?")) { teachers = teachers.filter(x => x.id !== id); updateSelects(); renderAll(); }
 }

 // Shop CRUD
 function openProductModal(id = null) {
 document.getElementById('product-modal').classList.remove('hide');
 if(id) {
 const p = shopItems.find(x => x.id === id);
 document.getElementById('product-modal-title').innerText = "Mahsulotni Tahrirlash";
 document.getElementById('product-id').value = p.id;
 document.getElementById('product-name').value = p.name;
 document.getElementById('product-price').value = p.price;
 document.getElementById('product-img').value = p.img;
 } else {
 document.getElementById('product-modal-title').innerText = "Yangi Mahsulot Qo'shish";
 document.getElementById('product-id').value = '';
 document.getElementById('product-name').value = '';
 document.getElementById('product-price').value = '';
 document.getElementById('product-img').value = '';
 }
 }
 function saveProduct() { 
 const id = document.getElementById('product-id').value;
 let img = document.getElementById('product-img').value;
 if(!img) img = 'fa-gift';

 const name = document.getElementById('product-name').value;
 const price = parseInt(document.getElementById('product-price').value);
 if(!name || isNaN(price)) { showNotification('Iltimos, barcha maydonlarni to\'g\'ri to\'ldiring!', 'error'); return; }
 const data = {
 name: document.getElementById('product-name').value,
 price: parseInt(document.getElementById('product-price').value),
 img: img
 };
 if(id) {
 const idx = shopItems.findIndex(x => x.id == id);
 shopItems[idx] = { ...shopItems[idx], ...data };
 } else {
 shopItems.push({ id: Date.now(), ...data });
 }
 closeModal('product-modal');
 renderAll();
 }
 function deleteProduct(id) {
 if(confirm("Rostdan ham mahsulotni o'chirasizmi?")) { shopItems = shopItems.filter(x => x.id !== id); renderAll(); }
 }

 // Coin Logic
 function openCoinModal(id) {
 const s = students.find(x => x.id === id);
 document.getElementById('coin-student-id').value = s.id;
 document.getElementById('coin-student-name').innerText = s.name;
 document.getElementById('coin-amount').value = '';
 document.getElementById('coin-modal').classList.remove('hide');
 }
 function giveCoins() {
 const id = document.getElementById('coin-student-id').value;
 const amount = parseInt(document.getElementById('coin-amount').value);
 if(amount && amount > 0) {
 const idx = students.findIndex(x => x.id == id);
 students[idx].coins += amount;
 closeModal('coin-modal');
 renderAll();
 }
 }

 // Theming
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
 
 // Initialize theme on load
 setTheme(currentTheme);
 