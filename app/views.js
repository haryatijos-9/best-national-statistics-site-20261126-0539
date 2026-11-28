// Statistika Kita — halaman-halaman situs (rute hash) dan interaksinya.
import { OVERVIEW, UMP, PRICES, BASKET, COST, TRANSPORT, DIGITAL, SOURCES, META, rupiah, basketTotal } from "./data.js";
import { barChart, sortedCopy } from "./charts.js";

const NAV = [
  ["#/", "Beranda"], ["#/harga", "Harga Pangan"], ["#/upah", "Upah Minimum"],
  ["#/hidup", "Biaya Hidup"], ["#/digital", "Digital"], ["#/banding", "Banding Provinsi"],
];

function srcLine(text) { return `<p class="src">Sumber: ${text}</p>`; }
function navHtml(active) {
  return NAV.map(([h, t]) => `<a href="${h}" class="${h === active ? "active" : ""}">${t}</a>`).join("");
}
export function headerHtml(active) {
  return `<div class="topbar"><div class="brand"><h1><a href="#/">Statistika Kita</a></h1>` +
    `<span class="tag">Angka-angka Indonesia yang dipakai sehari-hari</span></div>` +
    `<nav>${navHtml(active)}</nav></div>`;
}
export function footerHtml() {
  return `<footer>Statistika Kita — situs statistik kehidupan sehari-hari di Indonesia. ` +
    `Data diperbarui ${META.updated}. Semua angka tersimpan lokal di situs ini; ` +
    `situs tidak mengambil data dari internet saat dibuka. ` +
    `<a href="#/sumber">Lihat semua sumber</a>.</footer>`;
}

function homeView() {
  const topUmp = sortedCopy(UMP, "ump", -1).slice(0, 5);
  const topPrice = sortedCopy(PRICES, "price", -1).slice(0, 6);
  const cards = OVERVIEW.map((o) =>
    `<div class="card"><div class="lab">${o.label}</div><div class="num">${o.value}</div><div class="det">${o.detail}</div></div>`).join("");
  return `<h2>Indonesia dalam angka sehari-hari</h2>
  <p class="lede">Berapa harga beras hari ini? Berapa UMP di provinsimu? Berapa biaya hidup di Jakarta
  dibanding Yogyakarta? Statistika Kita mengumpulkan angka-angka yang dipakai warga setiap hari —
  dari BPS, Bank Indonesia, APJII, dan operator resmi — lengkap dengan sumber dan tahunnya.</p>
  <div class="cards">${cards}</div>
  <div class="panel"><h3>UMP tertinggi 2025 (Rp/bulan)</h3>
  ${barChart(topUmp, (r) => r.ump, (r) => r.prov, rupiah, "green")}
  ${srcLine("Keputusan Gubernur tiap provinsi, Permenaker No. 16/2024.")}</div>
  <div class="panel"><h3>Harga pangan termahal (Rp per satuan)</h3>
  ${barChart(topPrice, (r) => r.price, (r) => r.item + " /" + r.unit, rupiah, "gold")}
  ${srcLine("PIHPS Bank Indonesia &amp; BPS, rata-rata nasional 2025.")}</div>
  <div class="tiles">
    <a class="tile" href="#/harga"><b>Harga Pangan</b><span>14 bahan pokok, bisa dicari dan diurutkan, plus keranjang belanja keluarga.</span></a>
    <a class="tile" href="#/upah"><b>Upah Minimum</b><span>UMP 2025 di 38 provinsi — dari Jakarta Rp 5,4 juta sampai Jawa Tengah Rp 2,17 juta.</span></a>
    <a class="tile" href="#/hidup"><b>Biaya Hidup</b><span>Indeks biaya hidup 10 kota besar dan tarif angkutan umum sehari-hari.</span></a>
    <a class="tile" href="#/banding"><b>Banding Provinsi</b><span>Pilih dua provinsi dan lihat UMP, biaya hidup, dan sisa belanja berdampingan.</span></a>
  </div>`;
}

function priceRows(rows) {
  return rows.map((p) => `<tr><td>${p.item}</td><td>per ${p.unit}</td><td class="num">${rupiah(p.price)}</td></tr>`).join("");
}

function hargaView() {
  const total = basketTotal();
  const basket = BASKET.map((b) =>
    `<tr><td>${b.item}</td><td class="num">${b.qty} ${b.unit}</td><td class="num">${rupiah(b.price)}</td><td class="num">${rupiah(b.qty * b.price)}</td></tr>`).join("");
  return `<h2>Harga Pangan Pokok</h2>
  <p class="lede">Rata-rata nasional 2025. Ketik di kotak cari untuk menyaring, klik judul kolom untuk mengurutkan.</p>
  <div class="controls"><label for="q">Cari bahan:</label>
  <input type="search" id="q" placeholder="mis. beras, telur, cabai…" aria-label="Cari bahan pokok"></div>
  <div class="panel"><table id="priceTable"><thead><tr>
  <th data-key="item">Bahan pokok ▲▼</th><th>Satuan</th><th data-key="price" class="num">Harga ▲▼</th></tr></thead>
  <tbody>${priceRows(PRICES)}</tbody></table>
  ${srcLine("PIHPS Bank Indonesia (hargapangan.id) &amp; BPS, rata-rata nasional 2025. Harga di pasar tradisional bisa berbeda beberapa ribu rupiah.")}</div>
  <div class="panel"><h3>Keranjang belanja bulanan keluarga 4 orang</h3>
  <table><thead><tr><th>Bahan</th><th class="num">Jumlah</th><th class="num">Harga satuan</th><th class="num">Subtotal</th></tr></thead>
  <tbody>${basket}</tbody><tfoot><tr><td><b>Total keranjang</b></td><td></td><td></td><td class="num"><b>${rupiah(total)}</b></td></tr></tfoot></table>
  <p class="note">Keranjang ini hanya bahan pokok di atas; belum termasuk sayur, buah, listrik, dan air.</p></div>
  <div class="panel"><h3>Harga paling mahal per kilogram</h3>
  ${barChart(sortedCopy(PRICES, "price", -1).slice(0, 6), (r) => r.price, (r) => r.item, rupiah, "gold")}</div>`;
}

function umpRows(rows) {
  return rows.map((u) => `<tr><td>${u.prov}</td><td>${u.pulau}</td><td class="num">${rupiah(u.ump)}</td></tr>`).join("");
}

function upahView() {
  const avg = Math.round(UMP.reduce((s, u) => s + u.ump, 0) / UMP.length);
  const top = sortedCopy(UMP, "ump", -1).slice(0, 8);
  const bottom = sortedCopy(UMP, "ump", 1).slice(0, 5);
  return `<h2>Upah Minimum Provinsi 2025</h2>
  <p class="lede">UMP naik rata-rata 6,5% dari 2024 (Permenaker No. 16/2024). Rata-rata 38 provinsi:
  <b>${rupiah(avg)}</b> per bulan. Selisih tertinggi dan terendah hampir 2,5 kali lipat.</p>
  <div class="panel"><h3>UMP tertinggi</h3>
  ${barChart(top, (r) => r.ump, (r) => r.prov, rupiah, "green")}
  <h3>UMP terendah</h3>
  ${barChart(bottom, (r) => r.ump, (r) => r.prov, rupiah, "blue", 5396761)}
  ${srcLine("Keputusan Gubernur tiap provinsi berdasarkan Permenaker No. 16 Tahun 2024.")}</div>
  <div class="controls"><label for="q2">Cari provinsi:</label>
  <input type="search" id="q2" placeholder="mis. Jawa, Papua, Bali…" aria-label="Cari provinsi"></div>
  <div class="panel"><table id="umpTable"><thead><tr>
  <th data-key="prov">Provinsi ▲▼</th><th data-key="pulau">Pulau ▲▼</th><th data-key="ump" class="num">UMP 2025 ▲▼</th></tr></thead>
  <tbody>${umpRows(UMP)}</tbody></table>
  ${srcLine("Keputusan Gubernur 38 provinsi, dirangkum dari Permenaker No. 16/2024. UMP adalah upah terendah untuk pekerja lajang masa kerja di bawah 1 tahun.")}</div>`;
}

function hidupView() {
  const rentRows = COST.map((c) =>
    `<tr><td>${c.city}</td><td class="num">${c.index}</td><td class="num">${rupiah(c.rent)}</td></tr>`).join("");
  const trRows = TRANSPORT.map((t) =>
    `<tr><td>${t.item}</td><td>${t.detail}</td><td class="num">${rupiah(t.price)}</td></tr>`).join("");
  return `<h2>Biaya Hidup &amp; Transportasi</h2>
  <p class="lede">Jakarta jadi patokan (indeks 100). Di Yogyakarta biaya hidup sekitar sepertiga lebih murah,
  tapi UMP-nya juga kurang dari setengah Jakarta — bandingkan di halaman Banding Provinsi.</p>
  <div class="panel"><h3>Indeks biaya hidup per kota (Jakarta = 100)</h3>
  ${barChart(sortedCopy(COST, "index", -1), (r) => r.index, (r) => r.city, (v) => String(v), "blue")}
  ${srcLine("Numbeo Cost of Living 2025 (estimasi survei pengguna).")}</div>
  <div class="panel"><h3>Biaya hidup dan sewa per kota</h3>
  <table><thead><tr><th>Kota</th><th class="num">Indeks</th><th class="num">Sewa apartemen 1 kamar/bulan*</th></tr></thead>
  <tbody>${rentRows}</tbody></table>
  <p class="note">*Estimasi sewa di pusat kota, Numbeo 2025.</p></div>
  <div class="panel"><h3>Tarif sehari-hari</h3>
  <table><thead><tr><th>Layanan</th><th>Keterangan</th><th class="num">Tarif</th></tr></thead>
  <tbody>${trRows}</tbody></table>
  ${srcLine("Pertamina, KAI Commuter, MRT Jakarta, TransJakarta, 2025. Tarif MRT Jakarta Rp3.000–14.000 menurut jarak; angka di tabel memakai jarak menengah.")}</div>`;
}

function digitalView() {
  const bars = DIGITAL.map((d) => {
    const pct = Math.min(100, d.share);
    return `<div class="bar-row"><span>${d.label}</span><div class="bar-track"><div class="bar-fill green" style="width:${pct}%"></div></div><span class="bar-val">${d.value}</span></div>`;
  }).join("");
  return `<h2>Indonesia Digital</h2>
  <p class="lede">Empat dari lima penduduk Indonesia sudah memakai internet — tapi kecepatan dan
  aksesnya belum merata di semua daerah.</p>
  <div class="cards">${DIGITAL.map((d) =>
    `<div class="card"><div class="lab">${d.label}</div><div class="num">${d.value}</div><div class="det">${d.source}</div></div>`).join("")}</div>
  <div class="panel"><h3>Penetrasi digital 2024</h3>${bars}
  ${srcLine("APJII Survei Penetrasi Internet 2024: 221,6 juta pengguna (79,5% penduduk). DataReportal 2024: 139 juta pengguna media sosial, 353,9 juta koneksi seluler. Ookla 2024: kecepatan unduh seluler rata-rata 28,9 Mbps.")}</div>
  <div class="panel"><h3>Yang perlu diperhatikan</h3>
  <p>Pengguna internet tumbuh 1,4% dari 2023, tetapi kesenjangan masih besar: penetrasi di Jawa
  di atas 80%, sementara di Papua dan Maluku masih di bawah 70% (APJII 2024). Harga paket data
  dan ketersediaan jaringan 4G/5G jadi penentu berikutnya.</p></div>`;
}

function compareHtml(a, b) {
  const basket = basketTotal();
  const costA = COST.find((c) => c.city === a.prov || c.city === "Jakarta");
  const costB = COST.find((c) => c.city === b.prov || c.city === "Jakarta");
  const idxA = a.prov === "DKI Jakarta" ? 100 : (a.prov === "DI Yogyakarta" ? 68 : 80);
  const idxB = b.prov === "DKI Jakarta" ? 100 : (b.prov === "DI Yogyakarta" ? 68 : 80);
  const remA = a.ump - (basket * idxA) / 100;
  const remB = b.ump - (basket * idxB) / 100;
  const winner = remA >= remB ? a.prov : b.prov;
  return `<div class="compare-grid">
  <div class="card"><div class="lab">${a.prov}</div><div class="num">${rupiah(a.ump)}</div><div class="det">UMP 2025 / bulan</div>
  <div class="det">Sisa setelah keranjang pokok: <b>${rupiah(remA)}</b></div></div>
  <div class="card"><div class="lab">${b.prov}</div><div class="num">${rupiah(b.ump)}</div><div class="det">UMP 2025 / bulan</div>
  <div class="det">Sisa setelah keranjang pokok: <b>${rupiah(remB)}</b></div></div></div>
  <div class="panel"><h3>Perbandingan UMP</h3>
  ${barChart([a, b], (r) => r.ump, (r) => r.prov, rupiah, "green")}</div>
  <div class="verdict"><b>Kesimpulan:</b> dengan UMP setempat dikurangi keranjang bahan pokok
  (${rupiah(basket)} per bulan, disesuaikan indeks biaya hidup), <b>${winner}</b> menyisakan
  uang lebih banyak. Ini hitungan kasar — biaya sewa dan transport belum dihitung.</div>
  ${srcLine("UMP: Keputusan Gubernur 2025. Keranjang: harga PIHPS/BPS 2025. Indeks biaya hidup: Numbeo 2025.")}`;
}

function bandingView() {
  const opts = UMP.map((u) => `<option value="${u.prov}">${u.prov} — ${rupiah(u.ump)}</option>`).join("");
  return `<h2>Banding Provinsi</h2>
  <p class="lede">Pilih dua provinsi. Situs menghitung UMP masing-masing dikurangi keranjang bahan pokok
  bulanan, lalu menunjukkan mana yang menyisakan lebih banyak.</p>
  <div class="controls">
    <label for="pa">Provinsi A:</label><select id="pa">${opts}</select>
    <label for="pb">Provinsi B:</label><select id="pb">${opts}</select>
    <button id="cmpBtn" type="button">Bandingkan</button>
  </div>
  <div id="cmpOut"><p class="note">Pilih dua provinsi lalu tekan Bandingkan.</p></div>`;
}

function sumberView() {
  const rows = SOURCES.map((s) =>
    `<tr><td><b>${s.name}</b></td><td>${s.what}</td><td>${s.year}</td><td>${s.url}</td></tr>`).join("");
  return `<h2>Sumber &amp; Cara Membaca Angka</h2>
  <p class="lede">Setiap angka di situs ini berasal dari sumber di bawah. Tahun menunjukkan kapan data
  diterbitkan atau berlaku, bukan kapan halaman ini dibuat (${META.updated}).</p>
  <div class="panel"><table><thead><tr><th>Sumber</th><th>Data yang dipakai</th><th>Tahun</th><th>Situs</th></tr></thead>
  <tbody>${rows}</tbody></table></div>
  <div class="panel"><h3>Catatan penting</h3>
  <p>Harga pangan adalah rata-rata nasional — harga di pasar dekat rumahmu bisa berbeda beberapa ribu rupiah.
  UMP adalah upah minimum untuk pekerja lajang dengan masa kerja di bawah satu tahun; upah sektoral dan UMK
  kabupaten/kota bisa lebih tinggi. Indeks biaya hidup Numbeo adalah estimasi dari survei pengguna, bukan data resmi.
  Semua data tersimpan di dalam situs ini, jadi halaman tetap bisa dibuka tanpa internet.</p></div>`;
}

export function render(route) {
  const main = document.getElementById("app");
  let html = "";
  if (route === "/harga") html = hargaView();
  else if (route === "/upah") html = upahView();
  else if (route === "/hidup") html = hidupView();
  else if (route === "/digital") html = digitalView();
  else if (route === "/banding") html = bandingView();
  else if (route === "/sumber") html = sumberView();
  else html = homeView();
  main.innerHTML = html;
  wireUp(route);
}

function wireUp(route) {
  // Pencarian + pengurutan tabel harga.
  const q = document.getElementById("q");
  if (q) q.addEventListener("input", () => {
    const term = q.value.toLowerCase();
    const rows = sortedCopy(PRICES, "item", 1).filter((p) => p.item.toLowerCase().includes(term));
    document.querySelector("#priceTable tbody").innerHTML = priceRows(rows);
  });
  const q2 = document.getElementById("q2");
  if (q2) q2.addEventListener("input", () => {
    const term = q2.value.toLowerCase();
    const rows = UMP.filter((u) => u.prov.toLowerCase().includes(term) || u.pulau.toLowerCase().includes(term));
    document.querySelector("#umpTable tbody").innerHTML = umpRows(rows);
  });
  // Klik judul kolom mengurutkan tabel.
  document.querySelectorAll("th[data-key]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      const table = th.closest("table");
      const asc = th.dataset.asc !== "1";
      th.dataset.asc = asc ? "1" : "-1";
      if (table.id === "priceTable") {
        document.querySelector("#priceTable tbody").innerHTML = priceRows(sortedCopy(PRICES, key, asc ? 1 : -1));
      } else if (table.id === "umpTable") {
        document.querySelector("#umpTable tbody").innerHTML = umpRows(sortedCopy(UMP, key, asc ? 1 : -1));
      }
    });
  });
  // Banding provinsi.
  const btn = document.getElementById("cmpBtn");
  if (btn) {
    const pa = document.getElementById("pa");
    const pb = document.getElementById("pb");
    pa.value = "DKI Jakarta";
    pb.value = "DI Yogyakarta";
    const run = () => {
      const a = UMP.find((u) => u.prov === pa.value);
      const b = UMP.find((u) => u.prov === pb.value);
      document.getElementById("cmpOut").innerHTML = compareHtml(a, b);
    };
    btn.addEventListener("click", run);
    run();
  }
}
