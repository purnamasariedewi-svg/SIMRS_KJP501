// --- DATABASE INITIALIZATION ---
function loadDatabase() {
    const localData = localStorage.getItem('simrs_db_pasien');
    if (localData) {
        return JSON.parse(localData);
    } else {
        // Data default jika LocalStorage masih kosong
        return [
            { norm: "001201", nik: "3275010101800001", nama: "TN. AHMAD JUNAIDI", tglLahir: "1980-01-01", jk: "L", alamat: "Jakarta", unit: "RAJAL", diagnosa: "Hypertension", icd10: "I10", snomed: "38341003", status: "TERLAYANI" },
            { norm: "001202", nik: "3275010101950002", nama: "NY. SITI AMINAH", tglLahir: "1995-05-12", jk: "P", alamat: "Bekasi", unit: "RAJAL", diagnosa: "Dyspepsia", icd10: "K30", snomed: "55476001", status: "ANTRI" }
        ];
    }
}

// Fungsi untuk menyimpan perubahan ke memori browser
function saveDatabase() {
    localStorage.setItem('simrs_db_pasien', JSON.stringify(listPasien));
}

// --- GLOBAL STATE ---
let listPasien = loadDatabase(); // Sekarang mengambil dari LocalStorage

// --- AUTHENTICATION ---
function authLogin() {
    const u = document.getElementById('login-user').value.toUpperCase();
    const p = document.getElementById('login-pass').value;
    if (u === "RMIK" && p === "RMIK2026") {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        showPage('pendaftaran');
        startClock();
    } else {
        showToast("Login Gagal! Gunakan RMIK / RMIK2026", "error");
    }
}

function logout() { location.reload(); }

function startClock() {
    setInterval(() => {
        const now = new Date();
        document.getElementById('clock').innerText = now.toLocaleString('id-ID');
    }, 1000);
}

// --- NAVIGATION ---
function showPage(pageId) {
    const area = document.getElementById('content-area');
    const title = document.getElementById('page-title');
    
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('sidebar-active'));
    const activeNav = document.getElementById('nav-' + pageId);
    if(activeNav) activeNav.classList.add('sidebar-active');

    switch(pageId) {
        case 'pendaftaran':
            title.innerText = "Pendaftaran Pasien Baru";
            area.innerHTML = renderPendaftaran();
            break;
        case 'cari-pasien':
            title.innerText = "Pencarian Pasien Lama";
            area.innerHTML = renderCariPasien();
            break;
        case 'rekam-medis':
            title.innerText = "E-Rekam Medis (Input Klinis)";
            area.innerHTML = renderRekamMedis();
            break;
        case 'mapping':
            title.innerText = "Data Master Mapping";
            area.innerHTML = renderMapping();
            break;
        case 'laporan':
            title.innerText = "Laporan Morbiditas";
            area.innerHTML = renderLaporan();
            break;
        case 'top-penyakit':
            title.innerText = "50 Besar Penyakit";
            area.innerHTML = renderTop50();
            break;
    }
}

// --- RENDERERS ---
function renderPendaftaran() {
    return `
    <div class="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div class="bg-blue-600 p-6 text-white flex justify-between items-center">
            <div>
                <h3 class="text-xl font-bold">Form Registrasi Pasien</h3>
                <p class="text-blue-100 text-xs uppercase font-bold tracking-widest mt-1">Identitas Baru</p>
            </div>
            <span class="bg-blue-500/50 px-3 py-1 rounded-full text-[10px] font-bold">RM: 00${listPasien.length + 1201}</span>
        </div>
        <div class="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
                <label class="block"><span class="text-xs font-bold text-slate-500">NIK *</span><input type="text" id="p-nik" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"></label>
                <label class="block"><span class="text-xs font-bold text-slate-500">NAMA *</span><input type="text" id="p-nama" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none uppercase font-bold"></label>
                <div class="grid grid-cols-2 gap-4">
                    <label class="block"><span class="text-xs font-bold text-slate-500">TGL LAHIR</span><input type="date" id="p-tgl" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"></label>
                    <label class="block"><span class="text-xs font-bold text-slate-500">GENDER</span><select id="p-jk" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"><option value="L">L</option><option value="P">P</option></select></label>
                </div>
            </div>
            <div class="space-y-4">
                <label class="block"><span class="text-xs font-bold text-slate-500">ALAMAT</span><textarea id="p-alamat" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl h-[105px] outline-none"></textarea></label>
                <label class="block"><span class="text-xs font-bold text-slate-500">UNIT</span><select id="p-unit" class="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-blue-600"><option value="RAJAL">POLIKLINIK</option><option value="IGD">IGD</option></select></label>
            </div>
            <div class="md:col-span-2 pt-6 flex justify-end gap-3"><button onclick="simpanPasienBaru()" class="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg">Simpan</button></div>
        </div>
    </div>`;
}

function renderCariPasien() {
    let rows = listPasien.map(p => `
        <tr class="hover:bg-slate-50 border-b border-slate-100">
            <td class="p-4 font-mono font-bold text-blue-600">${p.norm}</td>
            <td class="p-4 font-bold uppercase">${p.nama}</td>
            <td class="p-4 text-xs">${p.nik}</td>
            <td class="p-4 text-xs font-bold">${p.jk}</td>
            <td class="p-4"><span class="px-2 py-1 rounded text-[9px] font-bold ${p.status==='TERLAYANI'?'bg-green-100 text-green-600':'bg-amber-100 text-amber-600'}">${p.status}</span></td>
            <td class="p-4 text-center"><button onclick="layaniPasien('${p.norm}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-[10px] font-bold shadow-md">REKAM MEDIS</button></td>
        </tr>`).join('');

    return `
    <div class="space-y-6">
        <div class="bg-white p-6 rounded-3xl shadow-sm"><input type="text" onkeyup="filterTabelPasien(this.value)" placeholder="Cari No.RM / Nama..." class="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none"></div>
        <div class="bg-white rounded-3xl shadow-xl overflow-hidden"><table class="w-full text-left">
            <thead class="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase"><tr><th class="p-4">No. RM</th><th class="p-4">Nama</th><th class="p-4">NIK</th><th class="p-4">JK</th><th class="p-4">Status</th><th class="p-4 text-center">Aksi</th></tr></thead>
            <tbody id="tabel-pasien-body">${rows}</tbody>
        </table></div>
    </div>`;
}

function renderRekamMedis() {
    return `
    <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1 space-y-6">
            <div class="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
                <h4 class="text-xs font-bold text-slate-400 uppercase mb-4">Pilih Pasien</h4>
                <select id="rm-pasien" onchange="loadPasienInfo(this.value)" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm outline-none">
                    <option value="">-- Pilih Antrian --</option>
                    ${listPasien.filter(p=>p.status==='ANTRI').map(p => `<option value="${p.norm}">${p.norm} - ${p.nama}</option>`).join('')}
                </select>
                <div id="rm-info" class="mt-4 p-4 bg-blue-50 rounded-2xl hidden">
                    <p id="info-nama" class="font-bold text-blue-900"></p>
                    <p id="info-unit" class="text-xs font-medium text-blue-700"></p>
                </div>
            </div>
            <div class="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
                <h4 class="text-xs font-bold text-slate-400 uppercase mb-4">Cari Diagnosis</h4>
                <input type="text" id="rm-diag-search" onkeyup="searchDiagnosis(this.value)" placeholder="Ketik diagnosa..." class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm mb-2">
                <div id="diag-results" class="max-h-60 overflow-y-auto divide-y divide-slate-100"></div>
                <input type="hidden" id="final-icd10"><input type="hidden" id="final-icd9"><input type="hidden" id="final-snomed"><input type="hidden" id="final-klinis">
            </div>
        </div>
        <div class="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <div class="grid grid-cols-1 gap-6">
                <textarea id="rm-keluhan" placeholder="Subjective (Keluhan)" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl h-24 text-sm"></textarea>
                <textarea id="rm-fisik" placeholder="Objective (Fisik)" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl h-24 text-sm"></textarea>
                <div class="p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-xl">
                    <textarea id="rm-obat" class="w-full bg-transparent outline-none h-32 text-sm font-medium text-indigo-900" placeholder="Planning (Terapi)"></textarea>
                </div>
            </div>
            <div id="mapping-preview" class="mt-6 p-4 bg-slate-900 rounded-2xl hidden text-white">
                <h5 class="text-[10px] text-blue-400 uppercase font-bold" id="v-klinis"></h5>
                <div class="grid grid-cols-3 mt-2">
                    <div><p class="text-[8px] text-slate-500 uppercase">ICD-10</p><p id="v-icd10" class="text-lg font-bold"></p></div>
                    <div><p class="text-[8px] text-slate-500 uppercase">ICD-9</p><p id="v-icd9" class="text-lg font-bold"></p></div>
                    <div><p class="text-[8px] text-slate-500 uppercase">SNOMED</p><p id="v-snomed" class="text-[10px] font-mono"></p></div>
                </div>
            </div>
            <div class="mt-8 flex justify-end"><button onclick="simpanRekamMedis()" class="px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl">Simpan Assessment</button></div>
        </div>
    </div>`;
}

function renderMapping() {
    let rows = masterData.map(d => `
        <tr class="hover:bg-slate-50 border-b border-slate-100 text-xs">
            <td class="p-4 font-bold text-slate-800">${d.klinis}</td>
            <td class="p-4 font-mono text-blue-600 font-bold">${d.snomed}</td>
            <td class="p-4 font-bold text-indigo-600">${d.icd10}</td>
            <td class="p-4 font-bold text-emerald-600">${d.icd9}</td>
        </tr>`).join('');
    return `<div class="bg-white rounded-3xl shadow-xl overflow-hidden"><table class="w-full text-left">
        <thead class="bg-slate-900 text-[10px] font-bold text-slate-500 uppercase"><tr><th class="p-4">Diagnosis</th><th class="p-4">SNOMED</th><th class="p-4">ICD-10</th><th class="p-4">ICD-9</th></tr></thead>
        <tbody>${rows}</tbody>
    </table></div>`;
}

function renderLaporan() {
    return `<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-3xl shadow-lg border">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Total</p><h2 class="text-4xl font-bold">${listPasien.length}</h2>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-lg border">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Terlayani</p><h2 class="text-4xl font-bold text-green-500">${listPasien.filter(p=>p.status==='TERLAYANI').length}</h2>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-lg border">
            <p class="text-[10px] font-bold text-slate-400 uppercase">Antrian</p><h2 class="text-4xl font-bold text-blue-600">${listPasien.filter(p=>p.status==='ANTRI').length}</h2>
        </div>
        <div class="md:col-span-3 bg-white p-8 rounded-3xl border">
            <h4 class="font-bold mb-6 uppercase text-sm">Data Morbiditas Terkini</h4>
            <table class="w-full text-xs">
                <thead class="border-b"><tr><th class="p-3 text-left">No.RM</th><th class="p-3 text-left">Nama</th><th class="p-3 text-left">Diagnosis</th><th class="p-3 text-left">ICD-10</th></tr></thead>
                <tbody>${listPasien.map(p => `<tr><td class="p-3 font-mono font-bold">${p.norm}</td><td class="p-3 font-bold">${p.nama}</td><td class="p-3">${p.diagnosa || '-'}</td><td class="p-3 font-bold text-indigo-600">${p.icd10 || '-'}</td></tr>`).join('')}</tbody>
            </table>
        </div>
    </div>`;
}

function renderTop50() {
    let counts = {};
    listPasien.forEach(p => { if(p.diagnosa) counts[p.diagnosa] = (counts[p.diagnosa] || 0) + 1; });
    let sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]);
    return `<div class="bg-white rounded-3xl shadow-xl p-8">
        <h4 class="font-bold mb-6 uppercase text-sm">Top Diagnosa</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${sorted.map(([diag, count], idx) => `<div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div class="flex items-center gap-4"><span class="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xs">${idx+1}</span><p class="font-bold text-sm">${diag}</p></div>
                <div class="text-right"><p class="text-xl font-black text-blue-600">${count}</p></div>
            </div>`).join('')}
        </div>
    </div>`;
}

// --- OPERATIONS ---
function simpanPasienBaru() {
    const nik = document.getElementById('p-nik').value;
    const nama = document.getElementById('p-nama').value;
    if(!nik || !nama) return showToast("Lengkapi data!", "error");
    const newRM = "00" + (listPasien.length + 1201);
    listPasien.push({
        norm: newRM, nik: nik, nama: nama.toUpperCase(),
        tglLahir: document.getElementById('p-tgl').value,
        jk: document.getElementById('p-jk').value,
        alamat: document.getElementById('p-alamat').value,
        unit: document.getElementById('p-unit').value,
        status: "ANTRI"
    });
    
    saveDatabase(); // SIMPAN PERUBAHAN
    showToast("Berhasil Daftar: " + newRM, "success");
    showPage('cari-pasien');
}

function layaniPasien(norm) {
    showPage('rekam-medis');
    setTimeout(() => {
        document.getElementById('rm-pasien').value = norm;
        loadPasienInfo(norm);
    }, 100);
}

function loadPasienInfo(norm) {
    const p = listPasien.find(x => x.norm === norm);
    const box = document.getElementById('rm-info');
    if(p) {
        box.classList.remove('hidden');
        document.getElementById('info-nama').innerText = p.nama;
        document.getElementById('info-unit').innerText = "Unit: " + p.unit;
    }
}

function searchDiagnosis(query) {
    const results = document.getElementById('diag-results');
    if(!query) { results.innerHTML = ""; return; }
    const filtered = masterData.filter(d => d.klinis.toLowerCase().includes(query.toLowerCase()));
    results.innerHTML = filtered.map(d => `
        <div onclick="pilihDiagnosis('${d.klinis}', '${d.icd10}', '${d.icd9}', '${d.snomed}')" class="p-3 diag-item transition-all">
            <p class="font-bold text-xs">${d.klinis}</p>
            <p class="text-[9px] text-slate-500">ICD: ${d.icd10} | SNOMED: ${d.snomed}</p>
        </div>`).join('');
}

function pilihDiagnosis(klinis, icd10, icd9, snomed) {
    document.getElementById('final-klinis').value = klinis;
    document.getElementById('final-icd10').value = icd10;
    document.getElementById('final-icd9').value = icd9;
    document.getElementById('final-snomed').value = snomed;
    document.getElementById('rm-diag-search').value = klinis;
    document.getElementById('diag-results').innerHTML = "";
    document.getElementById('mapping-preview').classList.remove('hidden');
    document.getElementById('v-klinis').innerText = klinis;
    document.getElementById('v-icd10').innerText = icd10;
    document.getElementById('v-icd9').innerText = icd9;
    document.getElementById('v-snomed').innerText = snomed;
}

function simpanRekamMedis() {
    const norm = document.getElementById('rm-pasien').value;
    const icd10 = document.getElementById('final-icd10').value;
    if(!norm || !icd10) return showToast("Data belum lengkap!", "error");
    const idx = listPasien.findIndex(p => p.norm === norm);
    listPasien[idx].diagnosa = document.getElementById('final-klinis').value;
    listPasien[idx].icd10 = icd10;
    listPasien[idx].snomed = document.getElementById('final-snomed').value;
    listPasien[idx].status = "TERLAYANI";
    
    saveDatabase(); // SIMPAN PERUBAHAN
    showToast("Rekam Medis Tersimpan!", "success");
    showPage('laporan');
}

function filterTabelPasien(val) {
    const rows = document.querySelectorAll('#tabel-pasien-body tr');
    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(val.toLowerCase()) ? '' : 'none';
    });
}

function showToast(msg, type) {
    const div = document.createElement('div');
    div.className = `fixed bottom-8 right-8 px-6 py-4 rounded-2xl text-white font-bold shadow-2xl z-[300] transition-all transform translate-y-20 ${type==='success'?'bg-emerald-500':'bg-red-500'}`;
    div.innerText = msg;
    document.body.appendChild(div);
    setTimeout(() => div.classList.remove('translate-y-20'), 100);
    setTimeout(() => { div.classList.add('translate-y-20'); setTimeout(() => div.remove(), 500); }, 3000);
}

// Init
showPage('pendaftaran');