/* APP WEB HIMKASI — membaca data id = 2 */

function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function txt(id,v){const el=document.getElementById(id);if(el)el.textContent=v==null?'':String(v);}
function html(id,v){const el=document.getElementById(id);if(el)el.innerHTML=v;}
function tgl(v){const d=new Date(v);return isNaN(d.getTime())?String(v||''):d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
function waLink(p){const d=String(p||'').replace(/\D/g,'');if(!d)return '#';return 'https://api.whatsapp.com/send/?phone='+(d.startsWith('0')?'62'+d.slice(1):d);}
function deepMerge(base,extra){const out=Array.isArray(base)?[...base]:{...base};if(!extra||typeof extra!=='object')return out;Object.keys(extra).forEach(k=>{const v=extra[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&out[k]&&typeof out[k]==='object'&&!Array.isArray(out[k]))out[k]=deepMerge(out[k],v);else if(v!==undefined&&v!==null)out[k]=v;});return out;}

async function loadData(){
  const cfg=window.KAPRODI_CONFIG||{};
  if(cfg.useApi){
    try{
      const base=(cfg.apiBase||'api').replace(/\/$/,'');
      const res=await fetch(base+'/get.php?id=2',{cache:'no-store'});
      const json=await res.json();
      if(json&&json.ok&&json.data&&Object.keys(json.data).length)return deepMerge(window.DEFAULT_HIMKASI,json.data);
    }catch(e){console.warn('API belum tersedia, pakai data default.',e);}
  }
  return window.DEFAULT_HIMKASI;
}

function fotoOrPlaceholder(url,nama){
  return url?`<img src="${esc(url)}" alt="${esc(nama)}">`:`<span class="avatar-placeholder">${esc(nama||'?').slice(0,2).toUpperCase()}</span>`;
}

function beritaCard(b,i){
  return `<article class="news-card reveal">
    <div class="news-thumb">${b.gambar?`<img src="${esc(b.gambar)}" alt="${esc(b.judul)}">`:'<span class="news-placeholder">HIMKASI</span>'}</div>
    <div class="news-body"><div class="news-meta"><span class="news-cat">${esc(b.kategori)}</span><span class="news-date">${esc(tgl(b.tanggal))}</span></div>
      <h3>${esc(b.judul)}</h3><p>${esc(b.ringkasan)}</p>
      <button type="button" class="news-more" data-news-open="${i}">Baca selengkapnya →</button></div></article>`;
}

function renderBerita(){
  const semua=(window.HIMKASI_BERITA||[]).slice().sort((a,b)=>((new Date(b.tanggal).getTime()||0)-(new Date(a.tanggal).getTime()||0)));
  const offset=window.HIMKASI_OFFSET,limit=6,grid=document.getElementById('beritaGrid');
  grid.insertAdjacentHTML('beforeend',semua.slice(offset,offset+limit).map(beritaCard).join(''));
  window.HIMKASI_OFFSET=Math.min(offset+limit,semua.length);
  txt('beritaInfo',`Menampilkan ${window.HIMKASI_OFFSET} dari ${semua.length} berita`);
  document.getElementById('beritaInfo').style.display=semua.length?'block':'none';
  document.getElementById('beritaLainnya').style.display=window.HIMKASI_OFFSET<semua.length?'inline-flex':'none';
  if(typeof window.HIMKASI_REVEAL==='function')window.HIMKASI_REVEAL();
}

function applyData(d){
  txt('heroNama',d.nama);txt('heroNamaLengkap',d.namaLengkap);txt('heroTagline',d.tagline);
  txt('judulTentang',d.namaLengkap);txt('deskripsi',d.deskripsi);
  txt('visiText',d.visi);
  html('misiList',(d.misi||[]).map(m=>`<li>${esc(m)}</li>`).join(''));
  html('pengurusGrid',(d.pengurus||[]).map(p=>`<div class="card dosen-card reveal"><div class="pengurus-foto">${fotoOrPlaceholder(p.foto,p.nama)}</div><span class="jabatan">${esc(p.jabatan)}</span><h3>${esc(p.nama)}</h3></div>`).join(''));
  window.HIMKASI_BERITA=d.berita||[];window.HIMKASI_OFFSET=0;renderBerita();
  txt('kontakProdi',d.prodi+' · '+d.kampus);
  const e=document.getElementById('kontakEmail');if(e){e.textContent=d.kontak.email;e.href='mailto:'+d.kontak.email;}
  const ig=document.getElementById('kontakIg');if(ig){ig.textContent=d.kontak.instagram||'—';if(d.kontak.instagram)ig.href=d.kontak.instagram;}
  const wa=document.getElementById('kontakWa');if(wa){wa.textContent=d.kontak.whatsapp;wa.href=waLink(d.kontak.whatsapp);}
}

function setupModal(){
  const modal=document.getElementById('newsModal');
  document.getElementById('beritaGrid').addEventListener('click',ev=>{
    const btn=ev.target.closest('[data-news-open]');if(!btn)return;
    const sorted=(window.HIMKASI_BERITA||[]).slice().sort((a,b)=>((new Date(b.tanggal).getTime()||0)-(new Date(a.tanggal).getTime()||0)));
    const item=sorted[Number(btn.getAttribute('data-news-open'))];if(!item)return;
    txt('modalKategori',item.kategori);txt('modalJudul',item.judul);txt('modalTanggal',tgl(item.tanggal));
    txt('modalPenulis',item.penulis||'HIMKASI');txt('modalIsi',item.isi||'');
    const img=document.getElementById('modalGambar');
    if(item.gambar){img.src=item.gambar;img.style.display='block';}else{img.removeAttribute('src');img.style.display='none';}
    modal.classList.add('show');
  });
  const close=()=>modal.classList.remove('show');
  document.getElementById('modalClose').addEventListener('click',close);
  modal.addEventListener('click',e=>{if(e.target===modal)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  document.getElementById('beritaLainnya').addEventListener('click',renderBerita);
}

loadData().then(d=>{applyData(d);setupModal();}).catch(e=>console.error('Gagal memuat data HIMKASI:',e));
