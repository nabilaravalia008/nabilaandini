/* =========================================================
   KONFIGURASI — cukup edit bagian ini, lalu commit ke GitHub.
   Biarkan url kosong ("") jika belum ada; akan tampil placeholder.
   ========================================================= */
const CONFIG = {
  profil: {
    nama: "NABILA REVALIA ANDINI",
    tagline: "Mahasiswa Sosial Ekonomi Perikanan, FPIK Universitas Lambung Mangkurat. Kumpulan profil dan tugas kuliah saya ada di halaman ini.",
    foto: "assets/foto/foto_profil_nabila.jpg",
    biodata: [
      ["Nama lengkap", "Nabila Revalia Andini"],
      ["NIM", "2410715120009"],
      ["Tempat, tanggal lahir", "Banjarbaru, 28 April 2006"],
      ["Program studi", "Sosial Ekonomi Perikanan"],
      ["Kampus", "Fakultas Perikanan dan Ilmu Kelautan, Universitas Lambung Mangkurat"],
      ["Alamat", "Komplek Pondok Kopi No. 6B, Banjarbaru"],
      ["Email", "nabilaravalia008@gmail.com"],
      ["Hobi", "Mendengarkan musik & menonton film"]
    ],
    // Lagu: isi youtubeId (kode setelah v= di link YouTube) agar yang tampil pemutar YouTube. ID Spotify ada di link lagu (open.spotify.com/track/ID). Poster: simpan di assets/foto/
    favorit: {
      lagu: { judul: "Untuk Perempuan Yang Sedang Dalam Pelukan", artis: "Payung Teduh", spotifyId: "0urpBLpcm6DOGzs86rcKd8", youtubeId: "6L9RKe4PwY8" },
      film: { judul: "Home Alone", poster: "assets/foto/poster_home_alone.webp" }
    }
  },

  // Foto galeri: simpan file di folder assets/foto/
  galeri: [
    { src: "assets/foto/iwak_kocak.jpg", caption: "Iwak Kocak Maba" },
    { src: "assets/foto/kampus_fpik_ulm.jpg", caption: "Kampus FPIK ULM" },
    { src: "assets/foto/foto_rumah.jpg", caption: "Foto Rumah" }
    // Foto berikutnya: simpan file di assets/foto/, lalu tambahkan baris di atas (beri koma setelah baris terakhir), contoh:
    // { src: "assets/foto/nama_file.jpg", caption: "Keterangan foto" }
  ],



  /* Jenis item:
     link = kartu dengan tombol menuju website (tidak ditampilkan langsung)
     web = website yang ditampilkan langsung (hanya jika situsnya mengizinkan)
     github = repo GitHub (README tampil langsung di halaman)
     form   = Google Form        sheet = Google Spreadsheet
     looker = Looker Studio      excel = file .xlsx (path di folder files/ atau link publik)
     tinggi = tinggi tampilan dalam px (opsional) */
  tugas: [
    {
      no: 1, judul: "BIODATA DIRI",
      deskripsi: "Website biodata diri saya yang sudah dipublikasikan di GitHub Pages. Klik tombol di bawah untuk membukanya.",
      item: [
        { jenis: "link", judul: "Website Biodata Diri", url: "https://nabilaandini28.github.io/Nabila-Revalia-Andini/" }
      ]
    },
    {
      no: 2, judul: "DATA DIRI TEMAN",
      item: [
        { jenis: "form",   judul: "Google Form", url: "https://docs.google.com/forms/d/e/1FAIpQLSfPPy07XdBjWNvOQRVjJ-RGY4T0AvWy4w4R68wv3zNihSM0Mg/viewform?usp=sharing&ouid=102976394600611127366" },
        { jenis: "sheet",  judul: "Spreadsheet Jawaban", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTmWp2s8MP11eLVNicDNXuoa0fuAdI0KebtCgY5EeL1cnWRfj4LKlpp1kOL9b4zz0Q_LN2BVnZJDfe9/pub?output=ods" },
        { jenis: "looker", judul: "Visualisasi Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/66f0d8ff-0a47-46c5-a738-05ce7f562a94/page/3q1DG" }
      ]
    },
    {
      no: 3, judul: "ANALISIS KEPUASAN PENGGUNAAN DOMPET DIGITAL SHOPEEPAY",
      item: [
        { jenis: "form",   judul: "Google Form", url: "https://docs.google.com/forms/d/e/1FAIpQLSdweRWMeRkTwj4-hYV7gxNtWcL59GA4QtgWCTpwmKbuBKO9kQ/viewform" },
        { jenis: "sheet",  judul: "Spreadsheet Jawaban", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQaW7qG12e8Epd33fWGhpfTjHEGSG9oWadkeLzMoBLJJril7iBGwfZ3ybzNIM2SopqA-soM3hkyX-Pt/pub?output=ods" },
        { jenis: "looker", judul: "Visualisasi Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/c006706b-a175-48d5-aa8e-0d752ffe09cd/page/ll1DG" },
        { jenis: "excel",  judul: "Analisis PIECES (Excel)", url: "files/pieces-shopeepay.xlsx" }
      ]
    },
    {
      no: 4, judul: "TUGAS AKHIR INDIVIDU",
      bagian: [
        { judul: "DATA TAMU KELOMPOK", item: [
          { jenis: "form",   judul: "Google Form Data Tamu Kelompok", url: "https://docs.google.com/forms/d/e/1FAIpQLScW1ylBc68A6SwJ1bHPKueExU6WOpl_j5zKDWs2Lare1kP4iQ/viewform" },
          { jenis: "sheet",  judul: "Spreadsheet Jawaban Data Tamu Kelompok", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSsoOuLNB_kRUUeRrLgFs_oZ2AG5-bD9kieQUCO6DUPH6R70O08f2dUo6buHBbDzT1CcV-YFUjD67mC/pub?output=ods" },
          { jenis: "looker", judul: "Visualisasi Data Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/7e818ad3-cf63-4f89-a144-bba0e2c5db1e" }
        ]},
        { judul: "DATA AGENDA SURAT KELOMPOK", item: [
          { jenis: "form",   judul: "Google Form Data Agenda Surat", url: "https://docs.google.com/forms/d/e/1FAIpQLSffVTWBN17PswY4WufUhkv5bpZkxzCfbep0CGVtvXebRiECWg/viewform" },
          { jenis: "sheet",  judul: "Spreadsheet Jawaban Data Agenda Surat", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSp202zPDc9-i8mvsFUKWUeuxF5VSxoFwxJ7c472id1h72swQfDRVQ9VwTrEaqBcROd0mUdPQyTcOPH/pub?output=ods" },
          { jenis: "looker", judul: "Visualisasi Data Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/ff6b0bf5-75bb-42d9-97d4-788206c79265/page/page_12345" }
        ]},
        { judul: "DATA NOTULEN RAPAT", item: [
          { jenis: "form",   judul: "Google Form Data Notulen Rapat", url: "https://docs.google.com/forms/d/e/1FAIpQLSeEyFY2bGhgDLc1KvUfIi8JW_lU4-QgyB7ietLjgzwVS2uZIw/viewform" },
          { jenis: "sheet",  judul: "Spreadsheet Jawaban Data Notulen Rapat", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTHasSy5VTEn587fQpCY5p6Pjh3ZwXYWD8IFT7G6GhqdTOn6w0t-tjF0dfYHkg7p2pKRRa2ZAFoDoZJ/pub?output=ods" },
          { jenis: "looker", judul: "Visualisasi Data Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/11f06dc9-1f59-47df-9e51-84bbe6f9a542/page/page_12345" }
        ]},
        { judul: "ANALISIS KEPUASAN TERHADAP DATA TAMU KELOMPOK, AGENDA SURAT, DAN NOTULEN RAPAT", item: [
          { jenis: "form",   judul: "Google Form Analisis Kepuasan", url: "https://docs.google.com/forms/d/e/1FAIpQLSftYtdEAmkSBXPqbB_U7Lt1IZGf0iBsi5Xae7GcgPMr1ebaPg/viewform" },
          { jenis: "sheet",  judul: "Spreadsheet Jawaban", url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQl6_5QymNUs8FpUGVQv_eJAqwbvNV-OrpkAckUSs0paP4XJqRRYW7q2eC1wWPYtYfM2tgVZCjGP9Vz/pub?output=ods" },
          { jenis: "looker", judul: "Visualisasi Data Looker Studio", url: "https://lookerstudio.google.com/embed/reporting/66fbba34-36e3-403d-8156-a3865828eaf9/page/page_12345" }
        ]}
      ]
    },
    {
      no: 5, judul: "TUGAS AKHIR KELOMPOK",
      deskripsi: "Tugas akhir kelompok yang dipublikasikan oleh teman saya di GitHub.",
      item: [
        { jenis: "github", judul: "Repositori Tugas Akhir Kelompok", url: "" }
      ]
    }
  ]
};

/* ===================== KODE PROGRAM ===================== */
const $ = (s, el = document) => el.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else n.setAttribute(k, v);
  }
  kids.flat().forEach(c => c && n.append(c));
  return n;
};

/* ---- Konversi link biasa menjadi link embed ---- */
function embedUrl(jenis, url) {
  try {
    const u = new URL(url, location.href);
    if (jenis === "form") {
      if (!u.pathname.includes("/viewform")) u.pathname = u.pathname.replace(/\/(edit|viewform)?\/?$/, "/viewform");
      u.searchParams.delete("usp"); u.searchParams.delete("ouid");
      u.searchParams.set("embedded", "true");
      return u.href;
    }
    if (jenis === "sheet") {
      if (/\/pub(html)?$/.test(u.pathname)) {   // spreadsheet yang "Dipublikasikan ke web"
        u.pathname = u.pathname.replace(/\/pub(html)?$/, "/pubhtml");
        u.search = "?widget=true&headers=false";
        return u.href;
      }
      const id = u.pathname.match(/\/d\/([^/]+)/)?.[1];
      return id ? `https://docs.google.com/spreadsheets/d/${id}/preview` : u.href;
    }
    if (jenis === "looker") {
      u.hostname = "lookerstudio.google.com"; u.port = "";
      if (u.pathname.includes("/embed/")) return u.href;
      u.pathname = u.pathname.replace("/reporting/", "/embed/reporting/");
      return u.href;
    }
    if (jenis === "excel") {
      const drive = u.href.match(/drive\.google\.com\/file\/d\/([^/]+)/);
      if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
      return "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(u.href);
    }
  } catch (e) { /* abaikan */ }
  return url;
}

function bukaLink(jenis, url) {
  const u = new URL(url, location.href);
  if (jenis === "form") { u.searchParams.delete("ouid"); u.searchParams.delete("usp"); }
  if (jenis === "sheet" && /\/pub(html)?$/.test(u.pathname)) { u.pathname = u.pathname.replace(/\/pub(html)?$/, "/pubhtml"); u.search = ""; }
  if (jenis === "looker") { u.hostname = "lookerstudio.google.com"; u.port = ""; u.pathname = u.pathname.replace("/embed/reporting/", "/reporting/"); }
  return u.href;
}

function placeholder(item) {
  return el("div", { class: "kosong" },
    el("p", { text: `Belum ada tautan untuk "${item.judul}".` }),
    el("p", {}, "Isi ", el("code", { text: "url" }), " pada CONFIG di script.js.")
  );
}

function renderEmbed(item) {
  if (!item.url) return placeholder(item);
  const src = embedUrl(item.jenis, item.url);
  const tinggi = item.tinggi || ({ form: 720, sheet: 560, looker: 640, excel: 600, web: 720 }[item.jenis] || 600);
  const box = el("div", { class: "embed", style: `--h:${tinggi}px` });
  box.append(el("iframe", {
    src, title: item.judul, loading: "lazy",
    allowfullscreen: "", referrerpolicy: "no-referrer-when-downgrade"
  }));
  return box;
}

/* ---- README repo GitHub langsung tampil di halaman ---- */
function renderGithub(item) {
  if (!item.url) return placeholder(item);
  const m = item.url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  const nama = m ? `${m[1]}/${m[2].replace(/\.git$/, "")}` : item.url;
  const isi = el("div", { class: "gh-isi markdown-body", text: "Memuat isi repositori…" });
  const kotak = el("div", { class: "gh" },
    el("div", { class: "gh-head" },
      el("strong", { text: nama }),
      el("a", { class: "btn sekunder", href: item.url, target: "_blank", rel: "noopener", text: "Buka di GitHub" })
    ), isi);

  if (m) {
    fetch(`https://api.github.com/repos/${nama}/readme`, { headers: { Accept: "application/vnd.github.html+json" } })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(html => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        doc.querySelectorAll("script,iframe,object,style").forEach(n => n.remove());
        doc.querySelectorAll("*").forEach(n => [...n.attributes].forEach(a => {
          if (a.name.startsWith("on")) n.removeAttribute(a.name);
        }));
        const base = `https://raw.githubusercontent.com/${nama}/HEAD/`;
        doc.querySelectorAll("img").forEach(i => {
          const s = i.getAttribute("src");
          if (s && !/^(https?:|data:)/.test(s)) i.src = base + s.replace(/^\.?\//, "");
        });
        doc.querySelectorAll("a").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
        isi.innerHTML = doc.body.innerHTML;
      })
      .catch(() => { isi.textContent = "README tidak dapat dimuat otomatis. Gunakan tombol “Buka di GitHub”."; });
  }
  return kotak;
}

function renderLink(item) {
  if (!item.url) return placeholder(item);
  let host = item.url;
  try { host = new URL(item.url).hostname; } catch (e) {}
  return el("div", { class: "gh" },
    el("div", { class: "gh-head" },
      el("strong", { text: host }),
      el("a", { class: "btn", href: item.url, target: "_blank", rel: "noopener", text: "Buka website" })));
}

/* ---- File Excel tampil langsung di halaman (dibaca & digambar ulang, tanpa iframe) ---- */
let sheetJsMuat = null;
function muatSheetJs() {
  if (window.XLSX) return Promise.resolve();
  return sheetJsMuat || (sheetJsMuat = new Promise((ok, gagal) => {
    const sc = el("script", { src: "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js" });
    sc.onload = ok; sc.onerror = gagal; document.head.append(sc);
  }));
}
function renderExcel(item) {
  if (!item.url) return placeholder(item);
  if (/drive\.google\.com/.test(item.url)) return renderEmbed(item);
  const box = el("div", { class: "xl" }, el("p", { class: "xl-status", text: "Memuat file Excel…" }));
  const tinggi = item.tinggi || 560;
  Promise.all([muatSheetJs(), fetch(item.url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })])
    .then(([, buf]) => {
      const wb = XLSX.read(buf, { type: "array" });
      const tabs = el("div", { class: "xl-tabs", role: "tablist" });
      const isi = el("div", { class: "xl-isi", style: `max-height:${tinggi}px` });
      const tampil = i => {
        isi.innerHTML = XLSX.utils.sheet_to_html(wb.Sheets[wb.SheetNames[i]], { header: "", footer: "" });
        isi.querySelectorAll("table").forEach(t => t.removeAttribute("id"));
        [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
      };
      wb.SheetNames.forEach((n, i) => tabs.append(el("button", { type: "button", role: "tab", text: n })));
      tabs.addEventListener("click", e => { const i = [...tabs.children].indexOf(e.target); if (i >= 0) tampil(i); });
      box.replaceChildren(tabs, isi); tampil(0);
    })
    .catch(() => {
      box.replaceChildren(el("p", { class: "xl-status" },
        "File Excel tidak dapat ditampilkan di sini (biasanya karena halaman dibuka langsung dari komputer). Buka lewat alamat GitHub Pages, atau ",
        el("a", { href: item.url, text: "unduh file-nya" }), "."));
    });
  return box;
}

function renderItem(item, level = "h4") {
  const wrap = el("div", { class: "sub" });
  const bar = el("div", { class: "sub-bar" }, el(level, { text: item.judul }));
  if (item.url && item.jenis !== "github" && item.jenis !== "link") {
    bar.append(el("a", { href: bukaLink(item.jenis, item.url), target: "_blank", rel: "noopener",
      text: item.jenis === "excel" ? "Unduh file" : "Buka di tab baru" }));
  }
  wrap.append(bar, item.jenis === "github" ? renderGithub(item) : item.jenis === "link" ? renderLink(item) : item.jenis === "excel" ? renderExcel(item) : renderEmbed(item));
  return wrap;
}

/* ---- Bangun halaman ---- */
function bangun() {
  const p = CONFIG.profil;
  document.title = `${p.nama} | Profil & Tugas`;
  $("#brandName").textContent = p.nama;
  $("#heroNama").textContent = p.nama;
  $("#heroTagline").textContent = p.tagline;
  $("#footerText").textContent = `© ${new Date().getFullYear()} ${p.nama}`;
  const foto = $("#heroFoto");
  foto.src = p.foto;
  foto.onerror = () => { foto.onerror = null; foto.src = svgInisial(p.nama); };

  $("#biodataList").append(...p.biodata.map(([k, v]) =>
    el("div", {}, el("dt", { text: k }), el("dd", { text: v }))));

  const f = p.favorit;
  if (f) {
    const fav = el("div", { class: "favorit" });
    if (f.lagu) fav.append(el("div", { class: "fav-kartu fav-lagu" },
      el("h3", { text: "Lagu favorit" }),
      el("p", { class: "fav-judul", text: `${f.lagu.judul} · ${f.lagu.artis}` }),
      f.lagu.youtubeId
        ? el("iframe", { src: `https://www.youtube-nocookie.com/embed/${f.lagu.youtubeId}`, title: f.lagu.judul,
            height: "220", loading: "lazy", allow: "encrypted-media; picture-in-picture", allowfullscreen: "" })
        : el("iframe", { src: `https://open.spotify.com/embed/track/${f.lagu.spotifyId}`, title: f.lagu.judul,
            height: "152", loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; fullscreen" }),
      el("p", { class: "fav-judul" }, el("a", { target: "_blank", rel: "noopener", text: f.lagu.youtubeId ? "Tidak muncul? Buka lagunya di YouTube" : "Tidak muncul? Buka lagunya di Spotify",
        href: f.lagu.youtubeId ? `https://www.youtube.com/watch?v=${f.lagu.youtubeId}` : `https://open.spotify.com/track/${f.lagu.spotifyId}` }))));
    if (f.film) {
      const img = el("img", { src: f.film.poster, alt: `Poster ${f.film.judul}`, loading: "lazy" });
      img.onerror = () => { img.onerror = null; img.src = svgInisial(f.film.judul, 400, 600); };
      fav.append(el("div", { class: "fav-kartu fav-film" },
        el("h3", { text: "Film favorit" }), img, el("p", { class: "fav-judul", text: f.film.judul })));
    }
    $("#biodata").append(fav);
  }

  const grid = $("#galeriGrid");
  CONFIG.galeri.forEach((g, i) => {
    const img = el("img", { src: g.src, alt: g.caption, loading: "lazy" });
    img.onerror = () => { img.onerror = null; img.src = svgInisial(`Foto ${i + 1}`, 800, 600); };
    grid.append(el("button", { type: "button", "aria-label": `Perbesar: ${g.caption}`, "data-i": i },
      img, el("span", { text: g.caption })));
  });
  grid.addEventListener("click", e => {
    const b = e.target.closest("button"); if (b) bukaLightbox(CONFIG.galeri[b.dataset.i], b.querySelector("img").src);
  });

  const wrap = $("#tugasWrap");
  CONFIG.tugas.forEach(t => {
    const sec = el("section", { class: "tugas", id: `tugas-${t.no}` },
      el("div", { class: "tugas-head" },
        el("div", { class: "tugas-no", text: t.no }),
        el("h2", { text: t.judul })));
    if (t.deskripsi) sec.append(el("p", { class: "tugas-desc", text: t.deskripsi }));
    (t.item || []).forEach(i => sec.append(renderItem(i)));
    (t.bagian || []).forEach((b, bi) => {
      const bag = el("div", { class: "bagian" }, el("h3", { text: `${t.no}.${bi + 1} ${b.judul}` }));
      b.item.forEach((i, ii) => bag.append(renderItem({ ...i, judul: `${t.no}.${bi + 1}.${ii + 1} ${i.judul}` })));
      sec.append(bag);
    });
    wrap.append(sec);
  });
}

function svgInisial(teks, w = 400, h = 400) {
  const ini = teks.trim().split(/\s+/).slice(0, 2).map(s => s[0]).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#c9d3e2"/><text x="50%" y="52%" font-family="sans-serif" font-size="${Math.min(w, h) / 4}" fill="#5a6676" text-anchor="middle" dominant-baseline="middle">${ini}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* ---- Lightbox ---- */
function bukaLightbox(g, src) {
  const lb = $("#lightbox");
  $("img", lb).src = src; $("img", lb).alt = g.caption;
  $("figcaption", lb).textContent = g.caption;
  lb.hidden = false; $(".lb-tutup", lb).focus();
}
function tutupLightbox() { $("#lightbox").hidden = true; }
$("#lightbox").addEventListener("click", e => {
  if (e.target.id === "lightbox" || e.target.classList.contains("lb-tutup")) tutupLightbox();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") tutupLightbox(); });

bangun();
