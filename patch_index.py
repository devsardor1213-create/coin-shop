import sys

with open("index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

new_lines = []
skip = False
for i, line in enumerate(lines):
    # Insert conditions view before </main> wrapper closes
    if i == 318:
        new_lines.append(line)
        new_lines.append("""
 <!-- CONDITIONS VIEW (Shartlar) -->
 <div id="view-conditions" class="view-section hide fade-in">
 <div class="glass-card rounded-2xl p-4 md:p-6">
 <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
 <div>
 <h3 class="text-xl font-bold text-white">Coin Berish Shartlari</h3>
 <p class="text-xs text-slate-400 mt-1">Ustozlar o'quvchilarga coin berishda ishlatadigan shartlar ro'yxati</p>
 </div>
 <button id="btn-add-condition" onclick="openConditionModal()" class="btn-primary w-full md:w-auto px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center gap-2">
 <i class="fa-solid fa-plus"></i> Yangi Shart Qo'shish
 </button>
 </div>
 <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="conditions-container"></div>
 </div>
 </div>
""")
        continue
    
    # Replace the coin modal amount input with the select dropdown
    if "id=\"coin-amount\"" in line and i < 470 and i > 450:
        new_lines.append(""" <div>
 <label class="block text-sm text-slate-400 mb-1">Shartni tanlang</label>
 <select id="coin-condition-select" onchange="onConditionChange()" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary mb-3">
 </select>
 <label class="block text-sm text-slate-400 mb-1">Coin Miqdori</label>
 <input type="number" id="coin-amount" class="w-full bg-slate-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary text-center text-lg font-bold" value="50" readonly>
 </div>
 <p id="coin-teacher-balance-text" class="text-xs text-amber-400 font-semibold mt-2 bg-amber-500/10 border border-amber-500/20 py-1.5 px-3 rounded-lg inline-block hide">Mavjud balansingiz: 0 coin</p>
""")
        continue

    # Skip garbage lines 498 to 763 (0-indexed 497 to 763)
    # Actually wait! The button ends at 497. 498 is `</button>` which is invalid.
    # Lines 498 (0-idx 497) is `</div>`.
    if i >= 498 and i <= 763:
        continue

    new_lines.append(line)

with open("index.html", "w", encoding="utf-8") as f:
    f.writelines(new_lines)
