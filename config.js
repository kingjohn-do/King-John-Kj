/* ============================================================
   CONFIG.JS — SATU-SATUNYA FILE YANG PERLU DIEDIT SEHARI-HARI
   ============================================================
   Semua isi website (menu, harga, promo, nomor WA, alamat, dll)
   diatur dari file ini. Kamu TIDAK perlu paham coding untuk
   mengedit file ini — cukup ganti teks/angka di antara tanda kutip " ".

   ATURAN PENTING:
   - Jangan hapus tanda kurung { } [ ] atau koma , di akhir baris.
   - Jangan hapus tanda kutip " " di sekitar teks.
   - Setelah edit, simpan file lalu upload ulang ke GitHub
     (lihat README.md langkah "Cara Update Konten").
   ============================================================ */

const KING_JOHN_CONFIG = {

  // 1) IDENTITAS BRAND
  brand: {
    name: "King John",
    tagline: "Rajanya Roti John",
    logo: "assets/logo.svg",              // ganti dengan file logo kamu, taruh di folder assets/
    instagram: "https://instagram.com/kingjohn.id",   // ganti / kosongkan jika belum ada
    tiktok: "https://tiktok.com/@kingjohn.id",
    themeColor: "#F5B301"
  },

  // 2) KONTAK & CHECKOUT WHATSAPP
  contact: {
    whatsappNumber: "6285157188619",      // format 62xxxxxxxxxx (tanpa + / spasi / 0 di depan)
    displayPhone: "0812-3456-7890",
    openHour: "16.00",
    closeHour: "22:00"
  },

  // 3) ALAMAT OUTLET (terhubung Google Maps)
  outlet: {
    name: "King John - Roti John & Roti Baghdad",
    address: "Jl. Antara Raya, RT.012/RW.010, Harapan Jaya, Kecamatan Medan Satria, Kota Bks, Jawa Barat 17124",
    mapsShareUrl: "https://maps.app.goo.gl/xxxxxxxx",  // link "Bagikan" dari Google Maps outlet kamu
    mapsEmbedUrl: "https://www.google.com/maps?q=-6.2607,107.1420&output=embed" // ganti koordinat outlet kamu
  },

  // 4) LAYANAN ANTAR / FREE ONGKIR
  delivery: {
    active: true,
    text: "Gratis Ongkir radius 3km (min. order Rp50.000). Di luar radius, ongkir sesuai jarak (hitung otomatis saat checkout WhatsApp)."
  },

  // 5) LOGO HALAL
  halal: {
    show: true,
    number: "ID32110067560380526",   // ganti dengan nomor sertifikat halal asli kamu
    logo: "assets/halal.svg"           // ganti dengan file resmi logo Halal Indonesia (BPJPH) milikmu
  },

  // 6) PEMBAYARAN
  payment: {
    methods: ["Cash / Bayar di Tempat (COD)", "QRIS (semua e-wallet & m-banking)"],
    qrisImage: "assets/qris.svg"       // ganti dengan gambar QRIS asli tokomu
  },

  // 7) PROMO & VOUCHER
  promos: [
    {
      title: "Promo Buka Toko!",
      image: "assets/promo1.svg",
      description: "Diskon 20% semua menu Roti John khusus minggu ini.",
      voucherCode: "KINGJOHN20",
      discountPercent: 20
    },
    {
      title: "Beli 2 Gratis 1 Add On",
      image: "assets/promo2.svg",
      description: "Beli 2 Roti John ukuran XtraLarge, gratis 1 add on pilihan.",
      voucherCode: "GRATIS1ADDON",
      discountPercent: 0
    }
  ],

  // 8) KATEGORI MENU
  categories: ["Roti John", "Roti Baghdad", "Add On"],

  // 9) UKURAN + HARGA (dipakai di semua menu Roti John / Baghdad)
  sizes: [
    { code: "M",  label: "Medium 15cm",     priceAdd: 0 },
    { code: "L",  label: "Large 20cm",      priceAdd: 8000 },
    { code: "XL", label: "Xtra Large 30cm", priceAdd: 18000 }
  ],

  // 10) ISIAN YANG BISA DIPILIH / DIHILANGKAN (centang = pakai)
  fillingOptions: [
    "Telur",
    "Potongan Sayur Kolbis & Selada",
    "Daging Ayam",
    "Daging Sapi",
    "Saus Khas King John",
    "Mayonais",
    "Saus Sambal"
  ],

  // 11) ADD ON TAMBAHAN (harga per porsi)
  addOns: [
    { name: "Extra Keju Slice", price: 5000 },
    { name: "Extra Daging Ayam", price: 8000 },
    { name: "Extra Daging Sapi", price: 10000 },
    { name: "Extra Telur", price: 4000 },
    { name: "Nugget (5pcs)", price: 7000 },
    { name: "Sosis (2pcs)", price: 6000 }
  ],

  // 12) CATATAN KHUSUS YANG BISA DIPILIH CUSTOMER
  noteOptions: [
    "Tidak Pedas",
    "Pedas Sedang",
    "Pedas Extra",
    "Tanpa Sayur",
    "Tanpa Telur",
    "Saus Dipisah"
  ],

  // 13) DAFTAR MENU — harga di bawah adalah harga ukuran Medium (harga size L/XL otomatis + priceAdd)
  menu: [
    {
      id: "rj-original",
      category: "Roti John",
      name: "Lite John",
      photo: "assets/roti-john.svg",
      basePrice: 22000,
      description: "Roti John klasik isi telur, potongan sayur kolbis & selada, daging ayam cincang, saus khas King John, mayonais, dan saus sambal.",
    },
    {
      id: "rj-sapi",
      category: "Roti John",
      name: "Roti John Beef Spesial",
      photo: "assets/roti-john.svg",
      basePrice: 25000,
      description: "Roti John dengan isian daging sapi melimpah, telur, sayur segar, saus khas King John, mayonais, dan saus sambal.",
    },
    {
      id: "rj-mix",
      category: "Roti John",
      name: "Roti John Mix (Ayam & Sapi)",
      photo: "assets/roti-john.svg",
      basePrice: 27000,
      description: "Kombinasi daging ayam dan sapi dalam satu roti, lengkap dengan telur, sayur, dan saus andalan King John.",
    },
    {
      id: "rb-original",
      category: "Roti Baghdad",
      name: "Roti Baghdad Original",
      photo: "assets/roti-baghdad.svg",
      basePrice: 22000,
      description: "Roti Baghdad lembut berisi telur, daging ayam cincang bumbu rempah khas Timur Tengah, sayuran segar, dan saus spesial.",
    },
    {
      id: "rb-sapi",
      category: "Roti Baghdad",
      name: "Roti Baghdad Beef",
      photo: "assets/roti-baghdad.svg",
      basePrice: 26000,
      description: "Roti Baghdad isi daging sapi bumbu rempah, telur, sayuran segar, dan saus khas King John.",
    },
    {
      id: "addon-fries",
      category: "Add On",
      name: "Kentang Goreng",
      photo: "assets/roti-john.svg",
      basePrice: 12000,
      description: "Kentang goreng renyah, cocok jadi teman makan roti John / Baghdad kamu.",
      noSize: true
    },
    {
      id: "addon-drink",
      category: "Add On",
      name: "Es Teh Manis",
      photo: "assets/roti-baghdad.svg",
      basePrice: 6000,
      description: "Minuman segar pelengkap makanmu.",
      noSize: true
    }
  ]
};
