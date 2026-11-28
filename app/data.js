// Statistika Kita — data kehidupan sehari-hari di Indonesia.
// Setiap angka membawa sumber dan tahunnya; halaman Sumber merinci semuanya.
// Nilai rupiah dibulatkan ke rupiah terdekat; harga adalah rata-rata nasional.
export const META = {
  country: "Indonesia",
  updated: "28 November 2026",
  note: "Semua data tersimpan di berkas ini — situs tidak mengambil data dari internet saat dibuka.",
};

export const OVERVIEW = [
  { label: "Penduduk", value: "281,6 jt", detail: "BPS, pertengahan 2024", kind: "jiwa" },
  { label: "Inflasi tahunan", value: "1,57%", detail: "BPS, 2024 (year-on-year)", kind: "persen" },
  { label: "Penduduk miskin", value: "8,57%", detail: "BPS, September 2024", kind: "persen" },
  { label: "Pengangguran terbuka", value: "4,76%", detail: "BPS, Februari 2025", kind: "persen" },
  { label: "Pengguna internet", value: "221,6 jt", detail: "APJII, 2024 (79,5% penduduk)", kind: "jiwa" },
  { label: "UMP tertinggi 2025", value: "Rp 5,4 jt", detail: "DKI Jakarta Rp 5.396.761", kind: "rupiah" },
];

// Upah Minimum Provinsi 2025 (Rp/bulan). Sumber: Keputusan Gubernur tiap provinsi
// berdasarkan Permenaker No. 16 Tahun 2024 (kenaikan rata-rata 6,5%), dirangkum BPS/media.
export const UMP = [
  { prov: "DKI Jakarta", ump: 5396761, pulau: "Jawa" },
  { prov: "Papua", ump: 4285850, pulau: "Papua" },
  { prov: "Papua Tengah", ump: 4285848, pulau: "Papua" },
  { prov: "Papua Selatan", ump: 4285850, pulau: "Papua" },
  { prov: "Papua Pegunungan", ump: 4285850, pulau: "Papua" },
  { prov: "Kep. Bangka Belitung", ump: 3876600, pulau: "Sumatera" },
  { prov: "Sulawesi Utara", ump: 3775425, pulau: "Sulawesi" },
  { prov: "Aceh", ump: 3685616, pulau: "Sumatera" },
  { prov: "Sumatera Selatan", ump: 3681571, pulau: "Sumatera" },
  { prov: "Sulawesi Selatan", ump: 3657527, pulau: "Sulawesi" },
  { prov: "Kep. Riau", ump: 3623653, pulau: "Sumatera" },
  { prov: "Papua Barat", ump: 3615000, pulau: "Papua" },
  { prov: "Papua Barat Daya", ump: 3614000, pulau: "Papua" },
  { prov: "Kalimantan Utara", ump: 3580160, pulau: "Kalimantan" },
  { prov: "Kalimantan Timur", ump: 3579313, pulau: "Kalimantan" },
  { prov: "Riau", ump: 3508776, pulau: "Sumatera" },
  { prov: "Kalimantan Selatan", ump: 3496194, pulau: "Kalimantan" },
  { prov: "Kalimantan Tengah", ump: 3473621, pulau: "Kalimantan" },
  { prov: "Maluku Utara", ump: 3408000, pulau: "Maluku" },
  { prov: "Jambi", ump: 3234535, pulau: "Sumatera" },
  { prov: "Gorontalo", ump: 3221731, pulau: "Sulawesi" },
  { prov: "Maluku", ump: 3141700, pulau: "Maluku" },
  { prov: "Sulawesi Barat", ump: 3104430, pulau: "Sulawesi" },
  { prov: "Sulawesi Tenggara", ump: 3073552, pulau: "Sulawesi" },
  { prov: "Sumatera Barat", ump: 2994193, pulau: "Sumatera" },
  { prov: "Bali", ump: 2996560, pulau: "Bali & Nusa Tenggara" },
  { prov: "Sumatera Utara", ump: 2992559, pulau: "Sumatera" },
  { prov: "Sulawesi Tengah", ump: 2914583, pulau: "Sulawesi" },
  { prov: "Banten", ump: 2905119, pulau: "Jawa" },
  { prov: "Lampung", ump: 2893070, pulau: "Sumatera" },
  { prov: "Kalimantan Barat", ump: 2878286, pulau: "Kalimantan" },
  { prov: "Bengkulu", ump: 2670039, pulau: "Sumatera" },
  { prov: "Nusa Tenggara Barat", ump: 2602931, pulau: "Bali & Nusa Tenggara" },
  { prov: "Nusa Tenggara Timur", ump: 2328969, pulau: "Bali & Nusa Tenggara" },
  { prov: "Jawa Timur", ump: 2305985, pulau: "Jawa" },
  { prov: "DI Yogyakarta", ump: 2264080, pulau: "Jawa" },
  { prov: "Jawa Barat", ump: 2191238, pulau: "Jawa" },
  { prov: "Jawa Tengah", ump: 2169349, pulau: "Jawa" },
];

// Harga pangan pokok, rata-rata nasional (Rp). Sumber: PIHPS Bank Indonesia & BPS, 2025.
export const PRICES = [
  { item: "Beras medium", unit: "kg", price: 14000 },
  { item: "Beras premium", unit: "kg", price: 16000 },
  { item: "Gula pasir", unit: "kg", price: 18000 },
  { item: "Minyak goreng curah", unit: "liter", price: 18500 },
  { item: "Minyak goreng kemasan", unit: "liter", price: 21000 },
  { item: "Telur ayam ras", unit: "kg", price: 28000 },
  { item: "Daging ayam ras", unit: "kg", price: 38000 },
  { item: "Daging sapi", unit: "kg", price: 140000 },
  { item: "Bawang merah", unit: "kg", price: 42000 },
  { item: "Bawang putih", unit: "kg", price: 42000 },
  { item: "Cabai merah keriting", unit: "kg", price: 48000 },
  { item: "Cabai rawit merah", unit: "kg", price: 55000 },
  { item: "Tempe", unit: "papan", price: 13000 },
  { item: "Tahu", unit: "bungkus", price: 11000 },
];

// Keranjang belanja bulanan keluarga 4 orang (estimasi dari harga di atas).
export const BASKET = [
  { item: "Beras medium", qty: 20, unit: "kg", price: 14000 },
  { item: "Telur ayam ras", qty: 4, unit: "kg", price: 28000 },
  { item: "Daging ayam ras", qty: 4, unit: "kg", price: 38000 },
  { item: "Minyak goreng curah", qty: 4, unit: "liter", price: 18500 },
  { item: "Gula pasir", qty: 3, unit: "kg", price: 18000 },
  { item: "Tempe", qty: 8, unit: "papan", price: 13000 },
  { item: "Tahu", qty: 8, unit: "bungkus", price: 11000 },
  { item: "Bawang merah", qty: 2, unit: "kg", price: 42000 },
];

// Indeks biaya hidup per kota (Jakarta = 100). Sumber: Numbeo Cost of Living 2025, estimasi.
export const COST = [
  { city: "Jakarta", index: 100, rent: 5200000 },
  { city: "Jayapura", index: 95, rent: 3800000 },
  { city: "Balikpapan", index: 82, rent: 3400000 },
  { city: "Surabaya", index: 78, rent: 2900000 },
  { city: "Bandung", index: 76, rent: 2800000 },
  { city: "Medan", index: 72, rent: 2500000 },
  { city: "Semarang", index: 69, rent: 2400000 },
  { city: "Yogyakarta", index: 68, rent: 2200000 },
  { city: "Makassar", index: 70, rent: 2300000 },
  { city: "Palembang", index: 68, rent: 2100000 },
];

// Transportasi sehari-hari (Rp, 2025). Sumber: operator resmi (Pertamina, KAI Commuter, MRT Jakarta, TransJakarta).
export const TRANSPORT = [
  { item: "Pertalite", detail: "per liter, Pertamina 2025", price: 10000 },
  { item: "Pertamax", detail: "per liter, Pertamina 2025", price: 12100 },
  { item: "KRL Commuter Line", detail: "per perjalanan Jabodetabek", price: 3000 },
  { item: "TransJakarta", detail: "per perjalanan", price: 3500 },
  { item: "MRT Jakarta", detail: "per perjalanan, Rp3.000–14.000", price: 9000 },
  { item: "Ojek online", detail: "rata-rata 5 km", price: 15000 },
  { item: "Angkot / mikrolet", detail: "per perjalanan di kota", price: 5000 },
];

// Dunia digital (2024). Sumber: APJII, We Are Social / DataReportal, Ookla Speedtest.
export const DIGITAL = [
  { label: "Pengguna internet", value: "221,6 jt", share: 79.5, source: "APJII 2024" },
  { label: "Pengguna media sosial", value: "139 jt", share: 49.9, source: "DataReportal 2024" },
  { label: "Pengguna ponsel", value: "353,9 jt", share: 127, source: "DataReportal 2024" },
  { label: "Kecepatan unduh seluler", value: "28,9 Mbps", share: 28.9, source: "Ookla, 2024" },
];

export const SOURCES = [
  { name: "Badan Pusat Statistik (BPS)", what: "Penduduk, inflasi, kemiskinan, pengangguran", year: "2024–2025", url: "bps.go.id" },
  { name: "Permenaker No. 16 Tahun 2024", what: "Upah Minimum Provinsi 2025, kenaikan rata-rata 6,5%", year: "2024", url: "kemnaker.go.id" },
  { name: "PIHPS — Bank Indonesia", what: "Harga pangan pokok rata-rata nasional", year: "2025", url: "hargapangan.id" },
  { name: "APJII — Survei Penetrasi Internet", what: "Pengguna internet Indonesia 221,6 juta", year: "2024", url: "apjii.or.id" },
  { name: "DataReportal / We Are Social", what: "Pengguna media sosial dan ponsel", year: "2024", url: "datareportal.com" },
  { name: "Numbeo Cost of Living", what: "Indeks biaya hidup antar kota (estimasi)", year: "2025", url: "numbeo.com" },
  { name: "Pertamina, KAI Commuter, MRT Jakarta", what: "Tarif BBM dan angkutan umum", year: "2025", url: "Operator resmi" },
];

export function rupiah(n) {
  return "Rp " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function basketTotal() {
  return BASKET.reduce((s, b) => s + b.qty * b.price, 0);
}
