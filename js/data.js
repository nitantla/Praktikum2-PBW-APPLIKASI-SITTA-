var dataPengguna = [
  {
    id: 1,
    nama: "Rina Wulandari",
    email: "rina@ut.ac.id",
    password: "rina123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Jakarta"
  },
  {
    id: 2,
    nama: "Agus Pranoto",
    email: "agus@ut.ac.id",
    password: "agus123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Makassar"
  },
  {
    id: 3,
    nama: "Siti Marlina",
    email: "siti@ut.ac.id",
    password: "siti123",
    role: "Puslaba",
    lokasi: "Pusat"
  },
  {
    id: 4,
    nama: "Doni Setiawan",
    email: "doni@ut.ac.id",
    password: "doni123",
    role: "Fakultas",
    lokasi: "FISIP"
  },
  {
    id: 5,
    nama: "Admin SITTA",
    email: "admin@ut.ac.id",
    password: "admin123",
    role: "Administrator",
    lokasi: "Pusat"
  }
];

var upbjjList = [
  "UPBJJ Jakarta",
  "UPBJJ Bandung",
  "UPBJJ Surabaya",
  "UPBJJ Malang",
  "UPBJJ Makassar",
  "UPBJJ Medan",
  "UPBJJ Semarang",
  "UPBJJ Yogyakarta"
];

var paket = [
  {
    kode: "0JKT01",
    nama: "Paket Jakarta 01",
    harga: 180000,
    isi: [
      { kode: "EKMA4216", nama: "Manajemen Keuangan" },
      { kode: "ASIP4301", nama: "Pengantar Ilmu Komunikasi" }
    ]
  },
  {
    kode: "0UPBJJBDG",
    nama: "Paket Bandung 01",
    harga: 220000,
    isi: [
      { kode: "PAUD4401", nama: "Perkembangan Anak Usia Dini" },
      { kode: "EKMA4310", nama: "Kepemimpinan" }
    ]
  },
  {
    kode: "0SBY02",
    nama: "Paket Surabaya 02",
    harga: 195000,
    isi: [
      { kode: "EKMA4310", nama: "Kepemimpinan" },
      { kode: "BIOL4211", nama: "Mikrobiologi Dasar" }
    ]
  },
  {
    kode: "0MLG01",
    nama: "Paket Malang 01",
    harga: 175000,
    isi: [
      { kode: "BIOL4211", nama: "Mikrobiologi Dasar" }
    ]
  },
  {
    kode: "0TMP01",
    nama: "Paket Tangerang 01",
    harga: 160000,
    isi: [
      { kode: "ASIP4301", nama: "Pengantar Ilmu Komunikasi" }
    ]
  }
];

var dataBahanAjar = [
  {
    kode: "ASIP4301",
    judul: "Pengantar Ilmu Komunikasi",
    kategori: "BMP",
    upbjj: "UPBJJ Jakarta",
    lokasiRak: "A-01-15",
    qty: 548,
    safety: 200,
    harga: 85000,
    catatanHTML: "Stok tersedia",
    cover: "assets/pengantarilkom.jpeg"
  },
  {
    kode: "EKMA4216",
    judul: "Manajemen Keuangan",
    kategori: "BMP",
    upbjj: "UPBJJ Jakarta",
    lokasiRak: "B-02-20",
    qty: 392,
    safety: 150,
    harga: 95000,
    catatanHTML: "Stok normal",
    cover: "assets/manajemenKeuangan.jpeg"
  },
  {
    kode: "EKMA4310",
    judul: "Kepemimpinan",
    kategori: "BMP",
    upbjj: "UPBJJ Surabaya",
    lokasiRak: "C-03-10",
    qty: 278,
    safety: 100,
    harga: 90000,
    catatanHTML: "Stok cukup",
    cover: "assets/kepemimpinan.jpeg"
  },
  {
    kode: "BIOL4211",
    judul: "Mikrobiologi Dasar",
    kategori: "BMP",
    upbjj: "UPBJJ Malang",
    lokasiRak: "D-04-05",
    qty: 165,
    safety: 80,
    harga: 100000,
    catatanHTML: "Perlu perhatian",
    cover: "assets/mikrobiologi.jpeg"
  },
  {
    kode: "PAUD4401",
    judul: "Perkembangan Anak Usia Dini",
    kategori: "BMP",
    upbjj: "UPBJJ Bandung",
    lokasiRak: "E-05-12",
    qty: 204,
    safety: 100,
    harga: 88000,
    catatanHTML: "Stok aman",
    cover: "assets/perkembangan.jpeg"
  },
  {
    kode: "EKMA4216",
    judul: "Manajemen Keuangan",
    kategori: "BMP",
    upbjj: "UPBJJ Bandung",
    lokasiRak: "B-02-18",
    qty: 45,
    safety: 150,
    harga: 95000,
    catatanHTML: "Stok menipis",
    cover: "assets/manajemenKeuangan.jpeg"
  },
  {
    kode: "ASIP4301",
    judul: "Pengantar Ilmu Komunikasi",
    kategori: "BMP",
    upbjj: "UPBJJ Surabaya",
    lokasiRak: "A-01-08",
    qty: 0,
    safety: 200,
    harga: 85000,
    catatanHTML: "Stok kosong",
    cover: "assets/pengantarilkom.jpeg"
  },
  {
    kode: "BIOL4211",
    judul: "Mikrobiologi Dasar",
    kategori: "BMP",
    upbjj: "UPBJJ Yogyakarta",
    lokasiRak: "D-04-03",
    qty: 25,
    safety: 80,
    harga: 100000,
    catatanHTML: "Perlu reorder",
    cover: "assets/mikrobiologi.jpeg"
  }
];

var dataTracking = {
  "DO2025-001": {
    noDO: "DO2025-001",
    nim: "049966522",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE Regular",
    tanggalKirim: "2025-08-25",
    paket: "0JKT01",
    total: 180000,
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN"
      },
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Diteruskan ke Kantor Jakarta Selatan"
      }
    ]
  },
  "DO2025-002": {
    noDO: "DO2025-002",
    nim: "049966523",
    nama: "Agus Pranoto",
    status: "Dikirim",
    ekspedisi: "JNE Express",
    tanggalKirim: "2025-08-25",
    paket: "0UPBJJBDG",
    total: 220000,
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN"
      },
      {
        waktu: "2025-08-25 16:30:10",
        keterangan: "Diteruskan ke Kantor Kota Bandung"
      },
      {
        waktu: "2025-08-26 12:15:33",
        keterangan: "Tiba di Hub: Kota BANDUNG"
      },
      {
        waktu: "2025-08-26 15:06:12",
        keterangan: "Proses antar ke Cimahi"
      },
      {
        waktu: "2025-08-26 20:00:00",
        keterangan: "Selesai Antar. Penerima: Agus Pranoto"
      }
    ]
  }
};
