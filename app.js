/* ============================================================================
   APP.JS — mengisi landing page dari data Supabase / DEFAULT_DATA
   ========================================================================== */

const ICONS = {
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  ledger: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h7"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2"/>',
  spreadsheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  invoice: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  bank: '<path d="M3 10l9-6 9 6"/><path d="M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18"/>',
  erp: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M8 9v11M14 9v11"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  flask: '<path d="M9 3h6M10 3v5l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V3"/><path d="M7 14h10"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.5 13l-1.5 8 5-3 5 3-1.5-8"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
};

function iconSvg(name, size = 24) {
  const path = ICONS[name] || ICONS.star;
  return `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${path}</svg>`;
}

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function txt(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value == null ? '' : String(value);
}

function html(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = value;
}

function deepMerge(base, extra) {
  const out = Array.isArray(base) ? [...base] : { ...base };
  if (!extra || typeof extra !== 'object') return out;
  Object.keys(extra).forEach(key => {
    const v = extra[key];
    if (v && typeof v === 'object' && !Array.isArray(v) && out[key] && typeof out[key] === 'object' && !Array.isArray(out[key])) {
      out[key] = deepMerge(out[key], v);
    } else if (v !== undefined && v !== null) {
      out[key] = v;
    }
  });
  return out;
}

function formatTanggal(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value || '');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function waLink(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  const normalized = digits.startsWith('0') ? '62' + digits.slice(1) : digits;
  return 'https://api.whatsapp.com/send/?phone=' + normalized;
}

async function loadData() {
  const cfg = window.KAPRODI_CONFIG || {};
  if (cfg.useApi) {
    try {
      const base = (cfg.apiBase || 'api').replace(/\/$/, '');
      const res = await fetch(base + '/get.php', { cache: 'no-store' });
      const json = await res.json();
      if (json && json.ok && json.data && Object.keys(json.data).length) {
        return deepMerge(window.DEFAULT_DATA, json.data);
      }
    } catch (e) {
      console.warn('API belum tersedia, pakai data default.', e);
    }
  }
  return window.DEFAULT_DATA;
}

function applyData(d) {
  // Header & hero
  txt('brandKampus', d.kampus);
  txt('brandSub', d.kampusSub);
  txt('heroEyebrow', d.kampusSub);
  html('heroNama', `${esc(d.namaDepan)}<br><span class="gold">${esc(d.namaUtama)}</span>`);
  txt('heroGelar', d.gelar);
  txt('heroJabatan', d.jabatan);
  txt('heroTagline', d.tagline ? `"${d.tagline}"` : '');
  txt('badgeNama', d.badgeNama);
  txt('badgeJabatan', d.badgeJabatan);

  // Foto formal (kalau diisi dari admin)
  if (d.fotoUrl) {
    const frame = document.getElementById('photoFrame');
    if (frame) frame.innerHTML = `<img src="${esc(d.fotoUrl)}" class="profile-img" alt="Foto formal Ketua Program Studi">`;
  }

  // Sambutan (tanpa card, satu alur vertically)
  html('welcomeGrid', (d.welcome || []).map(w => `
    <div class="sambutan-item reveal">
      <div class="sambutan-label">
        <div class="sambutan-no">${esc(w.no)}</div>
        <h3>${esc(w.judul)}</h3>
      </div>
      <div class="sambutan-body"><p>${esc(w.isi)}</p></div>
    </div>`).join(''));

  // Profil & keahlian
  txt('aboutLead', d.about.lead);
  html('eduTimeline', (d.about.pendidikan || []).map(p => `
    <div class="timeline-item">
      <div class="year">${esc(p.tahun)}</div>
      <h4>${esc(p.judul)}</h4>
      <p>${esc(p.keterangan)}</p>
    </div>`).join(''));
  html('expertiseChips', (d.about.keahlian || []).map(k => `<span class="chip">${esc(k)}</span>`).join(''));
  txt('quoteText', d.about.kutipan);
  txt('whoText', `${d.namaDepan} ${d.namaUtama}, ${d.gelar}`);
  html('miniStats', (d.about.statistik || []).map(s => `
    <div class="mini-stat"><b>${esc(s.nilai)}</b><span>${esc(s.label)}</span></div>`).join(''));
  txt('experienceText', d.about.pengalaman);

  // Visi, misi, roadmap
  txt('visiText', d.visimisi.visi);
  html('misiList', (d.visimisi.misi || []).map(m => `<li>${esc(m)}</li>`).join(''));
  txt('roadmapJudul', d.visimisi.roadmapJudul);
  txt('roadmapSub', d.visimisi.roadmapSub);
  html('roadmapSteps', (d.visimisi.roadmap || []).map((r, i) => `
    <div class="step reveal"><div class="no">${esc(r.no || i + 1)}</div><div class="th">${esc(r.tahap)}</div>
      <h4>${esc(r.judul)}</h4><p>${esc(r.isi)}</p></div>`).join(''));

  // Program unggulan
  html('programGrid', (d.program || []).map((p, i) => `
    <div class="card prog-card reveal">
      <div class="tag">${esc(p.tag)}</div>
      <div class="icon-box${i === 1 ? ' gold' : ''}">${iconSvg(p.ikon)}</div>
      <h3>${esc(p.judul)}</h3>
      <p>${esc(p.isi)}</p>
      <ul>${(p.poin || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>`).join(''));

  // Prospek karier
  html('karierGrid', (d.karier || []).map(k => `
    <div class="card karier-card reveal">
      <div class="icon-box">${iconSvg(k.ikon)}</div>
      <h3>${esc(k.nama)}</h3>
      <p>${esc(k.desc)}</p>
    </div>`).join(''));

  // Berita HIMKASI — tampilkan 6 dulu, sisanya lewat tombol "Muat lebih banyak"
  window.KAPRODI_BERITA = [...(d.berita || [])].sort((a, b) => {
    const da = new Date(a.tanggal).getTime() || 0;
    const db = new Date(b.tanggal).getTime() || 0;
    return db - da;
  });
  window.KAPRODI_NEWS_LIMIT = 6;
  window.KAPRODI_NEWS_OFFSET = 0;
  renderNewsBatch();

  // Publikasi & penghargaan
  txt('pubJudul', d.publikasi.judul);
  txt('pubSub', d.publikasi.sub);
  const pubs = [
    ...(d.publikasi.buku || []).map(b => ({ type: 'BUKU', cls: '', ...b })),
    ...(d.publikasi.jurnal || []).map(j => ({ type: 'JURNAL', cls: ' journal', ...j }))
  ];
  html('pubList', pubs.map(p => `
    <div class="pub-item">
      <span class="pub-type${p.cls}">${p.type}</span>
      <div><h4>${esc(p.judul)}</h4><p>${esc(p.meta)}</p></div>
    </div>`).join(''));
  const awards = document.querySelector('#awardsBox');
  if (awards) {
    const heading = awards.querySelector('h3');
    awards.innerHTML = '';
    if (heading) awards.appendChild(heading);
    awards.insertAdjacentHTML('beforeend', (d.publikasi.penghargaan || []).map(a => `
      <div class="award-item"><div class="yr">${esc(a.tahun)}</div>
        <p><b>${esc(a.judul)}</b>${esc(a.keterangan)}</p></div>`).join(''));
  }

  // Kontak
  txt('kontakSambutan', d.kontak.sambutan);
  html('kontakStats', `
    <div class="mini-stat"><b>${esc(d.kontak.jam)}</b><span>${esc(d.kontak.jamLabel)}</span></div>
    <div class="mini-stat"><b>${esc(d.kontak.ruang)}</b><span>${esc(d.kontak.ruangLabel)}</span></div>`);
  const email = document.getElementById('kontakEmail');
  if (email) { email.textContent = d.kontak.email; email.href = 'mailto:' + d.kontak.email; }
  txt('kontakAlamat', d.kontak.alamat);
  const wa = document.getElementById('kontakWa');
  if (wa) { wa.textContent = d.kontak.wa; wa.href = waLink(d.kontak.wa); }

  const socialMap = {
    'LinkedIn': d.kontak.linkedin,
    'Google Scholar': d.kontak.scholar,
    'ResearchGate': d.kontak.researchgate,
    'Scopus': d.kontak.scopus
  };
  document.querySelectorAll('.social').forEach(a => {
    const label = a.textContent.trim();
    const url = socialMap[label];
    if (url) a.href = url;
  });

  txt('footerNama', d.footerNama);
}

function newsCardHtml(b, i) {
  return `
    <article class="news-card reveal">
      <div class="news-thumb">${b.gambar
        ? `<img src="${esc(b.gambar)}" alt="${esc(b.judul)}">`
        : '<span class="news-placeholder">HIMKASI</span>'}</div>
      <div class="news-body">
        <div class="news-meta">
          <span class="news-cat">${esc(b.kategori)}</span>
          <span class="news-date">${esc(formatTanggal(b.tanggal))}</span>
        </div>
        <h3>${esc(b.judul)}</h3>
        <p>${esc(b.ringkasan)}</p>
        <button type="button" class="news-more" data-news-open="${i}">Baca selengkapnya →</button>
      </div>
    </article>`;
}

function renderNewsBatch() {
  const semua = window.KAPRODI_BERITA || [];
  const offset = window.KAPRODI_NEWS_OFFSET;
  const batas = window.KAPRODI_NEWS_LIMIT;
  const grid = document.getElementById('beritaGrid');
  if (!grid) return;

  grid.insertAdjacentHTML('beforeend', semua.slice(offset, offset + batas).map(newsCardHtml).join(''));
  window.KAPRODI_NEWS_OFFSET = Math.min(offset + batas, semua.length);

  const info = document.getElementById('beritaInfo');
  if (info) {
    info.textContent = `Menampilkan ${window.KAPRODI_NEWS_OFFSET} dari ${semua.length} berita`;
    info.style.display = semua.length ? 'block' : 'none';
  }
  const btn = document.getElementById('beritaLainnya');
  if (btn) btn.style.display = window.KAPRODI_NEWS_OFFSET < semua.length ? 'inline-flex' : 'none';

  if (typeof window.KAPRODI_REVEAL === 'function') window.KAPRODI_REVEAL();
}

function setupNewsMore() {
  const btn = document.getElementById('beritaLainnya');
  if (btn) btn.addEventListener('click', renderNewsBatch);
}

function setupNewsModal() {
  const modal = document.getElementById('newsModal');
  if (!modal) return;
  // Delegasi event: berita yang dimuat belakangan tetap bisa diklik
  document.getElementById('beritaGrid').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-news-open]');
    if (!btn) return;
    const item = (window.KAPRODI_BERITA || [])[Number(btn.getAttribute('data-news-open'))];
    if (!item) return;
    document.getElementById('modalKategori').textContent = item.kategori || '';
    document.getElementById('modalJudul').textContent = item.judul || '';
    document.getElementById('modalTanggal').textContent = formatTanggal(item.tanggal);
    document.getElementById('modalIsi').textContent = item.isi || '';
    document.getElementById('modalPenulis').textContent = item.penulis || 'HIMKASI';
    const img = document.getElementById('modalGambar');
    if (item.gambar) { img.src = item.gambar; img.style.display = 'block'; }
    else { img.removeAttribute('src'); img.style.display = 'none'; }
    modal.classList.add('show');
  });
  const close = () => modal.classList.remove('show');
  document.getElementById('modalClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

function animateCounters() {
  const targets = document.querySelectorAll('.mini-stat b:not(.counted)');
  if (!targets.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      el.classList.add('counted');
      const match = el.textContent.trim().match(/^(\d+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2];
      if (!Number.isFinite(target) || target > 999) return;
      let start = null;
      const step = ts => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / 900, 1);
        el.textContent = Math.round(target * progress) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  targets.forEach(el => io.observe(el));
}

loadData()
  .then(data => {
    applyData(data);
    if (typeof window.KAPRODI_REVEAL === 'function') window.KAPRODI_REVEAL();
    setupNewsModal();
    setupNewsMore();
    animateCounters();
  })
  .catch(e => console.error('Gagal memuat data kaprodi:', e));
