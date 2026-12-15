/* ============================================================================
   APP.JS — mengisi WEBSITE PRODI dari database (id = 1)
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
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'
};

function iconSvg(name, size = 24) {
  return `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${ICONS[name] || ICONS.star}</svg>`;
}
function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function txt(id, value) { const el = document.getElementById(id); if (el) el.textContent = value == null ? '' : String(value); }
function html(id, value) { const el = document.getElementById(id); if (el) el.innerHTML = value; }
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
function waLink(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  return 'https://api.whatsapp.com/send/?phone=' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits);
}

async function loadData() {
  const cfg = window.KAPRODI_CONFIG || {};
  if (cfg.useApi) {
    try {
      const base = (cfg.apiBase || 'api').replace(/\/$/, '');
      const res = await fetch(base + '/get.php?id=1', { cache: 'no-store' });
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

function photoOrPlaceholder(url, label) {
  return url
    ? `<img src="${esc(url)}" alt="${esc(label)}">`
    : `<span class="avatar-placeholder">${esc(label).slice(0, 2).toUpperCase()}</span>`;
}

function applyData(d) {
  // Header & hero
  txt('brandKampus', d.kampus);
  txt('brandSub', d.kampusSub + ' · ' + d.prodi);
  txt('heroEyebrow', d.kampus + ' · ' + d.kampusSub);
  txt('heroProdi', d.prodi);
  txt('heroTagline', d.tagline);
  txt('statTahun', d.tahunBerdiri);
  txt('statLulusan', d.jumlahLulusan);
  txt('statMitra', d.jumlahMitra);
  txt('statDosen', d.jumlahDosen);

  // Sejarah
  html('sejarahTimeline', (d.sejarah || []).map(s => `
    <div class="timeline-item">
      <div class="year">${esc(s.tahun)}</div>
      <h4>${esc(s.judul)}</h4>
      <p>${esc(s.isi)}</p>
    </div>`).join(''));

  // Visi misi & fokus
  txt('visiText', d.visimisi.visi);
  html('misiList', (d.visimisi.misi || []).map(m => `<li>${esc(m)}</li>`).join(''));
  txt('fokusJudul', d.visimisi.fokusJudul);
  txt('fokusSub', d.visimisi.fokusSub);
  html('fokusSteps', (d.visimisi.fokus || []).map((r, i) => `
    <div class="step reveal"><div class="no">${esc(r.no || i + 1)}</div><div class="th">${esc(r.tahap)}</div>
      <h4>${esc(r.judul)}</h4><p>${esc(r.isi)}</p></div>`).join(''));

  // Output prodi
  html('outputGrid', (d.output || []).map((o, i) => `
    <div class="card reveal">
      <div class="icon-box${i % 2 ? ' gold' : ''}">${iconSvg(o.ikon)}</div>
      <h3>${esc(o.judul)}</h3>
      <p>${esc(o.isi)}</p>
    </div>`).join(''));

  // Penulisan / publikasi
  txt('penulisanJudul', d.penulisan.judul);
  txt('penulisanSub', d.penulisan.sub);
  const pubs = [
    ...(d.penulisan.buku || []).map(b => ({ type: 'BUKU', cls: '', ...b })),
    ...(d.penulisan.jurnal || []).map(j => ({ type: 'JURNAL', cls: ' journal', ...j }))
  ];
  html('pubList', pubs.map(p => `
    <div class="pub-item"><span class="pub-type${p.cls}">${p.type}</span>
      <div><h4>${esc(p.judul)}</h4><p>${esc(p.meta)}</p></div></div>`).join(''));
  const awards = document.getElementById('awardsBox');
  if (awards) {
    const heading = awards.querySelector('h3');
    awards.innerHTML = '';
    if (heading) awards.appendChild(heading);
    awards.insertAdjacentHTML('beforeend', (d.penulisan.penghargaan || []).map(a => `
      <div class="award-item"><div class="yr">${esc(a.tahun)}</div>
        <p><b>${esc(a.judul)}</b>${esc(a.keterangan)}</p></div>`).join(''));
  }

  // Dosen
  html('dosenGrid', (d.dosen || []).map(g => `
    <div class="card dosen-card reveal">
      <div class="dosen-foto">${photoOrPlaceholder(g.foto, g.nama)}</div>
      <h3>${esc(g.nama)}</h3>
      <div class="dosen-gelar">${esc(g.gelar)}</div>
      <div class="dosen-jabatan">${esc(g.jabatan)}</div>
      <span class="chip">${esc(g.keahlian)}</span>
    </div>`).join(''));

  // Kurikulum
  html('kurikulumList', (d.kurikulum || []).map(k => `
    <div class="kur-item reveal">
      <div class="kur-sem">SMT ${esc(k.semester)}</div>
      <div><h4>${esc(k.judul)}</h4><p>${esc(k.isi)}</p></div>
    </div>`).join(''));

  // Peluang kerja
  html('karierGrid', (d.karier || []).map(k => `
    <div class="card karier-card reveal"><div class="icon-box">${iconSvg(k.ikon)}</div>
      <h3>${esc(k.nama)}</h3><p>${esc(k.desc)}</p></div>`).join(''));

  // Kerjasama
  html('kerjasamaGrid', (d.kerjasama || []).map(k => `
    <div class="card reveal"><div class="icon-box gold">${iconSvg('bank')}</div>
      <span class="news-cat">${esc(k.jenis)}</span>
      <h3>${esc(k.nama)}</h3><p>${esc(k.isi)}</p></div>`).join(''));

  // Penelitian
  html('penelitianList', (d.penelitian || []).map(p => `
    <div class="pub-item reveal"><span class="pub-type">${esc(p.tahun)}</span>
      <div><h4>${esc(p.judul)}</h4><p>${esc(p.peneliti)} — ${esc(p.isi)}</p></div></div>`).join(''));

  // Layanan
  html('layananGrid', (d.layanan || []).map(l => `
    <div class="card reveal"><div class="icon-box">${iconSvg(l.ikon)}</div>
      <h3>${esc(l.nama)}</h3><p>${esc(l.isi)}</p></div>`).join(''));

  // Sambutan Kaprodi (bagian kecil)
  txt('sambutanNama', d.sambutan.nama);
  txt('sambutanGelar', d.sambutan.gelar);
  txt('sambutanJabatan', d.sambutan.jabatan);
  txt('sambutanIsi', d.sambutan.isi);
  const sf = document.getElementById('sambutanFoto');
  if (sf) sf.innerHTML = photoOrPlaceholder(d.sambutan.foto, d.sambutan.nama);

  // Kontak
  const email = document.getElementById('kontakEmail');
  if (email) { email.textContent = d.kontak.email; email.href = 'mailto:' + d.kontak.email; }
  txt('kontakAlamat', d.kontak.alamat);
  const wa = document.getElementById('kontakWa');
  if (wa) { wa.textContent = d.kontak.wa; wa.href = waLink(d.kontak.wa); }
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
      if (!Number.isFinite(target) || target > 9999) return;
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
    animateCounters();
  })
  .catch(e => console.error('Gagal memuat data prodi:', e));
