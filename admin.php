<?php
/* Halaman admin. Autentikasi ditangani lewat api/login.php (session PHP). */
session_start();
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Kaprodi — Politeknik Prasetiya Mandiri</title>
  <link rel="icon" href="favicon.png" type="image/png" />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy: #07015f; --navy-2: #101a9e; --blue: #2a2aeb;
      --gold: #ffc400; --gold-soft: #fff4cc; --teal: #44afae;
      --ink: #1a1f3d; --muted: #667085; --line: #e6e8f2; --bg: #f5f6fb;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; color: var(--ink); background: var(--bg); line-height: 1.6; }
    a { color: var(--navy); }
    .topbar { background: linear-gradient(135deg, var(--navy), var(--navy-2), var(--blue)); color: #fff; border-bottom: 3px solid var(--gold); padding: 18px 0; }
    .wrap { max-width: 1000px; margin: 0 auto; padding: 0 24px; }
    .topbar .wrap { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand img { width: 46px; height: 46px; border-radius: 10px; background: #fff; padding: 3px; object-fit: contain; }
    .brand b { display: block; font-size: 15px; }
    .brand small { display: block; font-size: 11px; color: #cbd4f5; }
    .top-actions { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .who { font-size: 12px; color: #dbe4ff; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 18px; border: 0; border-radius: 10px; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 700; text-decoration: none; }
    .btn-gold { background: var(--gold); color: #2a1d05; }
    .btn-ghost { background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.3); }
    .btn-navy { background: var(--navy); color: #fff; }
    .btn-light { background: #fff; color: var(--navy); border: 1px solid var(--line); }
    .btn-danger { background: #fff0ef; color: #c0392b; border: 1px solid #f4c7c2; }
    .btn:hover { filter: brightness(.96); transform: translateY(-1px); }
    .main { padding: 34px 0 70px; }
    .panel { background: #fff; border: 1px solid var(--line); border-radius: 18px; box-shadow: 0 18px 45px rgba(7,1,95,.08); padding: 30px; }
    .panel h1 { font-size: 23px; color: var(--navy); margin-bottom: 4px; }
    .panel .sub { color: var(--muted); font-size: 13.5px; margin-bottom: 22px; }
    .login-box { max-width: 440px; margin: 40px auto; }
    .login-box .logo-center { text-align: center; margin-bottom: 18px; }
    .login-box .logo-center img { width: 72px; margin: 0 auto 10px; }
    .field { margin-bottom: 16px; }
    .field label { display: block; font-size: 12px; font-weight: 800; color: var(--navy); margin-bottom: 6px; letter-spacing: .3px; }
    .field input, .field textarea, .field select { width: 100%; padding: 11px 13px; border: 1px solid #d8deea; border-radius: 10px; font-family: inherit; font-size: 14px; color: var(--ink); background: #fff; }
    .field textarea { min-height: 90px; resize: vertical; }
    .field input:focus, .field textarea:focus, .field select:focus { outline: 2px solid rgba(42,42,235,.18); border-color: var(--blue); }
    .hint { font-size: 11px; color: var(--muted); margin-top: 4px; }
    .file-input { margin-top: 8px; font-size: 12px; color: var(--muted); }
    .file-preview img { display: block; width: 100%; max-width: 180px; height: auto; margin-top: 10px; border-radius: 8px; border: 1px solid var(--line); }
    .msg { padding: 12px 14px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; display: none; }
    .msg.error { display: block; background: #fff0ef; color: #b53025; border: 1px solid #f4c7c2; }
    .msg.success { display: block; background: #eafaf3; color: #0e7c58; border: 1px solid #b8e8d5; }
    .msg.info { display: block; background: #eef1ff; color: var(--navy); border: 1px solid #d5dcff; }
    .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 24px; border-bottom: 1px solid var(--line); padding-bottom: 12px; }
    .tab { padding: 8px 14px; border-radius: 9px; border: 0; background: transparent; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 700; color: var(--muted); }
    .tab.active { background: var(--navy); color: var(--gold); }
    .tab-pane { display: none; }
    .tab-pane.active { display: block; }
    .group-title { font-size: 13px; font-weight: 800; color: var(--blue); text-transform: uppercase; letter-spacing: 1px; margin: 8px 0 16px; border-bottom: 2px solid var(--gold); display: inline-block; padding-bottom: 5px; }
    .repeat { border: 1px solid var(--line); border-radius: 14px; padding: 18px; margin-bottom: 16px; background: #fbfcff; }
    .repeat-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap: 10px; }
    .repeat-head b { color: var(--navy); font-size: 13px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14px; }
    .save-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line); }
    .save-bar .status { font-size: 12px; color: var(--muted); margin-right: auto; }
    .account-box { margin-top: 30px; padding: 24px; border: 1px dashed #cfd8ea; border-radius: 14px; background: #fbfcff; }
    .account-box h3 { font-size: 16px; color: var(--navy); margin-bottom: 4px; }
    .account-box p { font-size: 12.5px; color: var(--muted); margin-bottom: 16px; }
    .account-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
    @media (max-width: 640px) { .account-grid { grid-template-columns: 1fr; } }
    footer.admin-foot { text-align: center; padding: 20px; color: var(--muted); font-size: 12px; }
    @media (max-width: 640px) { .grid2 { grid-template-columns: 1fr; } .panel { padding: 22px; } }
  </style>
</head>
<body>

  <div class="topbar">
    <div class="wrap">
      <div class="brand">
        <img src="logo-prasetiya.png" alt="Logo" />
        <div><b>ADMIN KAPRODI</b><small>Politeknik Prasetiya Mandiri · Kampus Utama Bogor</small></div>
      </div>
      <div class="top-actions" id="topActions" style="display:none;">
        <span class="who" id="whoAmI"></span>
        <a class="btn btn-ghost" href="index.html" target="_blank">Lihat Web ↗</a>
        <button class="btn btn-ghost" id="logoutBtn">Keluar</button>
      </div>
    </div>
  </div>

  <div class="main wrap">
    <div class="panel" id="loginPanel">
      <div class="login-box">
        <div class="logo-center"><img src="logo-prasetiya.png" alt="Logo" /></div>
        <h1>Masuk ke Halaman Admin</h1>
        <p class="sub">Hanya Kaprodi dan admin kampus yang bisa mengubah data.</p>
        <div class="msg" id="loginMsg"></div>
        <form id="loginForm">
          <div class="field"><label>Email</label><input type="email" id="email" required placeholder="kaprodi@prasetiyamandiri.ac.id" /></div>
          <div class="field"><label>Kata sandi</label><input type="password" id="password" required placeholder="••••••••" /></div>
          <button class="btn btn-navy" type="submit" style="width:100%;">Masuk</button>
        </form>
        <p class="hint" style="margin-top:14px;">Belum punya akun? Minta admin kampus membuatnya lewat <a href="install.php">install.php</a>.</p>
      </div>
    </div>

    <div class="panel" id="editorPanel" style="display:none;">
      <h1>Edit Data Kaprodi</h1>
      <p class="sub">Isi data di bawah lalu klik <b>Simpan Perubahan</b>. Landing page akan langsung menampilkannya.</p>
      <div class="msg" id="saveMsg"></div>
      <div class="tabs" id="tabs"></div>
      <div id="panes"></div>
      <div class="save-bar">
        <span class="status" id="statusText">Belum ada perubahan disimpan.</span>
        <button class="btn btn-light" id="resetBtn">Muat Ulang Data</button>
        <button class="btn btn-gold" id="saveBtn">Simpan Perubahan</button>
      </div>

      <div class="account-box">
        <h3>Pengaturan Akun</h3>
        <p>Kaprodi bisa mengganti kata sandinya sendiri di sini, tanpa bantuan pembuat sistem.</p>
        <div class="msg" id="passMsg"></div>
        <div class="account-grid">
          <div class="field"><label>Kata sandi lama</label><input type="password" id="oldPass" placeholder="••••••••" /></div>
          <div class="field"><label>Kata sandi baru</label><input type="password" id="newPass" placeholder="Minimal 6 karakter" /></div>
          <div class="field"><label>Ulangi kata sandi baru</label><input type="password" id="confirmPass" placeholder="••••••••" /></div>
        </div>
        <button class="btn btn-navy" id="changePassBtn" style="margin-top:6px;">Ubah Kata Sandi</button>
      </div>
    </div>
  </div>

  <footer class="admin-foot">Politeknik Prasetiya Mandiri — Sistem Manajemen Konten Kaprodi</footer>

  <script src="config.js"></script>
  <script>
    const loginPanel = document.getElementById('loginPanel');
    const editorPanel = document.getElementById('editorPanel');
    const loginMsg = document.getElementById('loginMsg');
    const saveMsg = document.getElementById('saveMsg');
    const apiBase = (window.KAPRODI_CONFIG.apiBase || 'api').replace(/\/$/, '');
    let draft = JSON.parse(JSON.stringify(window.DEFAULT_DATA));
    let currentTab = 0;
    let currentRole = '';
    let activeSchema = [];

    const ICON_OPTS = ['users','chart','target','ledger','calculator','spreadsheet','pie','invoice','bank','erp','award','shield','star','graduation','flask','eye'];

    const SCHEMA = [
      { tab: 'Identitas', fields: [
        { k:'kampus', l:'Nama kampus', t:'text' },
        { k:'kampusSub', l:'Sub-judul kampus', t:'text' },
        { k:'prodi', l:'Program studi', t:'text' },
        { k:'namaDepan', l:'Nama depan + gelar awal', t:'text' },
        { k:'namaUtama', l:'Nama utama (huruf emas)', t:'text' },
        { k:'gelar', l:'Gelar lengkap', t:'text' },
        { k:'jabatan', l:'Jabatan', t:'text' },
        { k:'tagline', l:'Tagline', t:'textarea' },
        { k:'badgeNama', l:'Nama panggilan di badge foto', t:'text' },
        { k:'badgeJabatan', l:'Keterangan badge foto', t:'text' },
        { k:'fotoUrl', l:'URL / path foto formal', t:'text', hint:'Misalnya: ./foto-kaprodi.jpg (taruh file di folder yang sama)' },
        { k:'footerNama', l:'Nama di copyright footer', t:'text' }
      ]},
      { tab: 'Sambutan', fields: [
        { k:'welcome', l:'Pesan sambutan (3 bagian)', t:'repeat', fields:[
          { k:'no', l:'Nomor', t:'text' }, { k:'judul', l:'Judul', t:'text' },
          { k:'ikon', l:'Ikon', t:'select', options:ICON_OPTS }, { k:'isi', l:'Isi pesan', t:'textarea' }
        ]}
      ]},
      { tab: 'Profil', fields: [
        { k:'about.lead', l:'Paragraf pembuka', t:'textarea' },
        { k:'about.pendidikan', l:'Riwayat pendidikan', t:'repeat', fields:[
          { k:'tahun', l:'Tahun', t:'text' }, { k:'judul', l:'Jenjang & bidang', t:'text' }, { k:'keterangan', l:'Keterangan', t:'text' }
        ]},
        { k:'about.keahlian', l:'Bidang keahlian (satu per baris)', t:'list' },
        { k:'about.pengalaman', l:'Pengalaman singkat', t:'textarea' },
        { k:'about.kutipan', l:'Kutipan filosofi', t:'textarea' },
        { k:'about.statistik', l:'Angka statistik', t:'repeat', fields:[
          { k:'nilai', l:'Nilai', t:'text' }, { k:'label', l:'Label', t:'text' }
        ]}
      ]},
      { tab: 'Prospek Karier', fields: [
        { k:'karier', l:'Prospek karier lulusan', t:'repeat', fields:[
          { k:'nama', l:'Nama peran', t:'text' },
          { k:'ikon', l:'Ikon', t:'select', options:ICON_OPTS },
          { k:'desc', l:'Deskripsi singkat', t:'text' }
        ]}
      ]},
      { tab: 'Visi & Misi', fields: [
        { k:'visimisi.visi', l:'Visi prodi', t:'textarea' },
        { k:'visimisi.misi', l:'Misi (satu per baris)', t:'list' },
        { k:'visimisi.roadmapJudul', l:'Judul roadmap', t:'text' },
        { k:'visimisi.roadmapSub', l:'Sub-judul roadmap', t:'text' },
        { k:'visimisi.roadmap', l:'Tahapan roadmap', t:'repeat', fields:[
          { k:'no', l:'Nomor', t:'text' }, { k:'tahap', l:'Tahap', t:'text' },
          { k:'judul', l:'Judul', t:'text' }, { k:'isi', l:'Deskripsi', t:'textarea' }
        ]}
      ]},
      { tab: 'Program', fields: [
        { k:'program', l:'Program unggulan', t:'repeat', fields:[
          { k:'tag', l:'Label', t:'text' }, { k:'ikon', l:'Ikon', t:'select', options:ICON_OPTS },
          { k:'judul', l:'Judul program', t:'text' }, { k:'isi', l:'Deskripsi', t:'textarea' },
          { k:'poin', l:'Poin (satu per baris)', t:'list' }
        ]}
      ]},
      { tab: 'Publikasi', fields: [
        { k:'publikasi.judul', l:'Judul bagian', t:'text' },
        { k:'publikasi.sub', l:'Sub-judul', t:'text' },
        { k:'publikasi.buku', l:'Buku', t:'repeat', fields:[
          { k:'judul', l:'Judul buku', t:'text' }, { k:'meta', l:'Penerbit / tahun / ISBN', t:'text' }
        ]},
        { k:'publikasi.jurnal', l:'Jurnal', t:'repeat', fields:[
          { k:'judul', l:'Judul artikel', t:'text' }, { k:'meta', l:'Jurnal / volume / DOI', t:'text' }
        ]},
        { k:'publikasi.penghargaan', l:'Penghargaan', t:'repeat', fields:[
          { k:'tahun', l:'Tahun', t:'text' }, { k:'judul', l:'Nama penghargaan', t:'text' }, { k:'keterangan', l:'Pemberi / kategori', t:'text' }
        ]}
      ]},
      { tab: 'Berita HIMKASI', fields: [
        { k:'berita', l:'Daftar berita / kegiatan', t:'repeat', fields:[
          { k:'judul', l:'Judul berita', t:'text' },
          { k:'tanggal', l:'Tanggal (YYYY-MM-DD)', t:'text' },
          { k:'kategori', l:'Kategori', t:'text' },
          { k:'ringkasan', l:'Ringkasan singkat', t:'textarea' },
          { k:'isi', l:'Isi lengkap', t:'textarea' },
          { k:'gambar', l:'Gambar berita', t:'file', hint:'Tempel URL atau klik "Pilih file" untuk upload dari komputer' },
          { k:'penulis', l:'Penulis', t:'text' }
        ]}
      ]},
      { tab: 'Kontak', fields: [
        { k:'kontak.sambutan', l:'Pesan kontak', t:'textarea' },
        { k:'kontak.jam', l:'Jam konsultasi', t:'text' }, { k:'kontak.jamLabel', l:'Label jam', t:'text' },
        { k:'kontak.ruang', l:'Ruang kerja', t:'text' }, { k:'kontak.ruangLabel', l:'Label ruang', t:'text' },
        { k:'kontak.email', l:'Email resmi', t:'text' }, { k:'kontak.alamat', l:'Alamat kantor', t:'text' },
        { k:'kontak.wa', l:'WhatsApp', t:'text' },
        { k:'kontak.linkedin', l:'URL LinkedIn', t:'text' }, { k:'kontak.scholar', l:'URL Google Scholar', t:'text' },
        { k:'kontak.researchgate', l:'URL ResearchGate', t:'text' }, { k:'kontak.scopus', l:'URL Scopus', t:'text' }
      ]}
    ];

    function esc(v) { return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
    function getPath(obj, path) { return path.split('.').reduce((o,k) => (o == null ? undefined : o[k]), obj); }
    function setPath(obj, path, value) {
      const keys = path.split('.'); let o = obj;
      keys.slice(0,-1).forEach(k => { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; o = o[k]; });
      o[keys[keys.length-1]] = value;
    }
    function clone(o) { return JSON.parse(JSON.stringify(o)); }

    async function api(url, options) {
      const res = await fetch(apiBase + url, Object.assign({ headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin' }, options));
      return res.json();
    }

    function fieldHtml(f, value, path) {
      const id = 'f_' + path.replace(/[^a-zA-Z0-9]/g, '_');
      let input = '';
      if (f.t === 'textarea') input = `<textarea id="${id}" data-path="${esc(path)}">${esc(value)}</textarea>`;
      else if (f.t === 'list') input = `<textarea id="${id}" data-path="${esc(path)}" data-type="list">${esc(Array.isArray(value) ? value.join('\n') : '')}</textarea>`;
      else if (f.t === 'select') input = `<select id="${id}" data-path="${esc(path)}">${(f.options||[]).map(o => `<option value="${esc(o)}"${o === value ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      else if (f.t === 'file') input = `
        <input id="${id}" type="text" data-path="${esc(path)}" value="${esc(value)}" placeholder="Tempel URL atau path gambar" />
        <input type="file" class="file-input" accept="image/*" data-file-for="${esc(path)}" />
        <div class="file-preview">${value ? `<img src="${esc(value)}" alt="Pratinjau gambar" />` : ''}</div>`;
      else input = `<input id="${id}" type="text" data-path="${esc(path)}" value="${esc(value)}">`;
      return `<div class="field"><label for="${id}">${esc(f.l)}</label>${input}${f.hint ? `<div class="hint">${esc(f.hint)}</div>` : ''}</div>`;
    }

    function repeatHtml(f, arr, path) {
      const items = Array.isArray(arr) ? arr : [];
      return `<div class="field">
        <div class="repeat-head"><b>${esc(f.l)}</b><button class="btn btn-light" type="button" data-add="${esc(path)}">+ Tambah</button></div>
        ${items.map((item,i) => `<div class="repeat">
          <div class="repeat-head"><b>Data ke-${i+1}</b><button class="btn btn-danger" type="button" data-del="${esc(path+'.'+i)}">Hapus</button></div>
          <div class="grid2">${f.fields.map(sub => fieldHtml(sub, item ? item[sub.k] : '', path+'.'+i+'.'+sub.k)).join('')}</div>
        </div>`).join('')}
      </div>`;
    }

    function renderForm() {
      document.getElementById('tabs').innerHTML = activeSchema.map((s,i) => `<button class="tab${i===currentTab?' active':''}" type="button" data-tab="${i}">${esc(s.tab)}</button>`).join('');
      document.getElementById('panes').innerHTML = activeSchema.map((s,i) => {
        const body = s.fields.map(f => {
          const value = getPath(draft, f.k);
          return f.t === 'repeat' ? repeatHtml(f, value, f.k) : fieldHtml(f, value, f.k);
        }).join('');
        return `<div class="tab-pane${i===currentTab?' active':''}" data-pane="${i}"><div class="group-title">${esc(s.tab)}</div>${body}</div>`;
      }).join('');
    }

    function collect() {
      const out = clone(draft);
      document.querySelectorAll('[data-path]').forEach(el => {
        const path = el.getAttribute('data-path');
        const value = el.getAttribute('data-type') === 'list'
          ? el.value.split('\n').map(s => s.trim()).filter(Boolean)
          : el.value;
        setPath(out, path, value);
      });
      return out;
    }

    function blankItem(fields) {
      const item = {};
      fields.forEach(f => { item[f.k] = f.t === 'list' ? [] : ''; });
      return item;
    }

    function showMsg(el, type, text) { el.className = 'msg ' + type; el.textContent = text; el.style.display = 'block'; }
    function showEditor(nama, role) {
      loginPanel.style.display = 'none';
      editorPanel.style.display = 'block';
      document.getElementById('topActions').style.display = 'flex';
      document.getElementById('whoAmI').textContent = (nama || 'Admin') + (role ? ' · ' + role : '');
      currentRole = role || '';
      activeSchema = currentRole === 'himkasi'
        ? SCHEMA.filter(s => s.tab === 'Berita HIMKASI')
        : SCHEMA;
      currentTab = 0;
    }

    async function loadRemote() {
      const res = await api('/get.php');
      if (res.ok && res.data && Object.keys(res.data).length) {
        draft = Object.assign(clone(window.DEFAULT_DATA), res.data);
        document.getElementById('statusText').textContent = res.updated_at
          ? 'Data terakhir disimpan: ' + new Date(res.updated_at.replace(' ','T')).toLocaleString('id-ID')
          : 'Data siap diedit.';
      }
      renderForm();
    }

    async function init() {
      const me = await api('/me.php');
      if (me.ok && me.loggedIn) { showEditor(me.nama, me.role); await loadRemote(); }
    }

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      showMsg(loginMsg, 'info', 'Memeriksa akun...');
      const res = await api('/login.php', {
        method: 'POST',
        body: JSON.stringify({ email: document.getElementById('email').value.trim(), password: document.getElementById('password').value })
      });
      if (!res.ok) { showMsg(loginMsg, 'error', res.error || 'Login gagal.'); return; }
      showMsg(loginMsg, 'success', 'Berhasil masuk.');
      showEditor(res.nama, res.role);
      await loadRemote();
    });

    document.getElementById('logoutBtn').addEventListener('click', async () => {
      await api('/logout.php', { method: 'POST', body: '{}' });
      editorPanel.style.display = 'none';
      loginPanel.style.display = 'block';
      document.getElementById('topActions').style.display = 'none';
      document.getElementById('email').value = '';
      document.getElementById('password').value = '';
    });

    document.getElementById('tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      draft = collect();
      currentTab = Number(btn.getAttribute('data-tab'));
      renderForm();
    });

    document.getElementById('panes').addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      const del = e.target.closest('[data-del]');
      if (!add && !del) return;
      draft = collect();
      if (add) {
        const path = add.getAttribute('data-add');
        const def = activeSchema.flatMap(s => s.fields).find(f => f.k === path);
        if (!def) return;
        if (!Array.isArray(getPath(draft, path))) setPath(draft, path, []);
        getPath(draft, path).push(blankItem(def.fields));
      } else {
        const parts = del.getAttribute('data-del').split('.');
        const idx = Number(parts.pop());
        const arr = getPath(draft, parts.join('.'));
        if (Array.isArray(arr)) arr.splice(idx, 1);
      }
      renderForm();
    });

    document.getElementById('panes').addEventListener('change', async (e) => {
      const picker = e.target.closest('[data-file-for]');
      if (!picker || !picker.files || !picker.files[0]) return;
      const path = picker.getAttribute('data-file-for');
      showMsg(saveMsg, 'info', 'Mengunggah gambar...');
      const fd = new FormData();
      fd.append('gambar', picker.files[0]);
      try {
        const res = await fetch(apiBase + '/upload.php', { method: 'POST', body: fd, credentials: 'same-origin' }).then(r => r.json());
        if (!res.ok) { showMsg(saveMsg, 'error', res.error || 'Gagal mengunggah gambar.'); return; }
        const hidden = document.querySelector('[data-path="' + path + '"]');
        if (hidden) hidden.value = res.path;
        const preview = picker.parentElement.querySelector('.file-preview');
        if (preview) preview.innerHTML = '<img src="' + esc(res.path) + '" alt="Pratinjau gambar" />';
        showMsg(saveMsg, 'success', 'Gambar berhasil diunggah. Jangan lupa klik Simpan Perubahan.');
      } catch (err) {
        showMsg(saveMsg, 'error', 'Gagal mengunggah: ' + err.message);
      }
    });

    document.getElementById('resetBtn').addEventListener('click', async () => {
      if (!confirm('Muat ulang data dari database? Perubahan yang belum disimpan akan hilang.')) return;
      await loadRemote();
      showMsg(saveMsg, 'info', 'Data berhasil dimuat ulang.');
    });

    document.getElementById('saveBtn').addEventListener('click', async () => {
      draft = collect();
      const res = await api('/save.php', { method: 'POST', body: JSON.stringify({ data: draft }) });
      if (!res.ok) { showMsg(saveMsg, 'error', res.error || 'Gagal menyimpan.'); return; }
      showMsg(saveMsg, 'success', 'Berhasil disimpan! Buka halaman web untuk melihat perubahan.');
      document.getElementById('statusText').textContent = 'Disimpan: ' + new Date().toLocaleString('id-ID');
    });

    document.getElementById('changePassBtn').addEventListener('click', async () => {
      const oldPass = document.getElementById('oldPass').value;
      const newPass = document.getElementById('newPass').value;
      const confirmPass = document.getElementById('confirmPass').value;
      if (!oldPass || !newPass || !confirmPass) {
        showMsg(passMsg, 'error', 'Semua kolom wajib diisi.');
        return;
      }
      const res = await api('/password.php', {
        method: 'POST',
        body: JSON.stringify({ old: oldPass, new: newPass, confirm: confirmPass })
      });
      if (!res.ok) { showMsg(passMsg, 'error', res.error || 'Gagal mengubah kata sandi.'); return; }
      showMsg(passMsg, 'success', 'Kata sandi berhasil diubah.');
      ['oldPass', 'newPass', 'confirmPass'].forEach(id => { document.getElementById(id).value = ''; });
    });

    init();
  </script>
</body>
</html>
