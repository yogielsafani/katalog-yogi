// ===== 1. DATA PRODUK =====
// Ganti "gambar" dengan nama file fotomu sendiri di folder img,
// misalnya "img/sepatu-saya.jpg"
const produk = [
  { nama: "Langkah Runner", merek: "Langkah", harga: 350000, gambar: "assets/langkah.png" },
  { nama: "Tapak Boots",    merek: "Tapak",   harga: 520000, gambar: "assets/tapak.png" },
  { nama: "Jejak Sandal",   merek: "Jejak",   harga: 150000, gambar: "assets/jejak.png" }
];

// ===== 2. AMBIL ELEMEN DARI HTML =====
const daftarProduk = document.getElementById("daftar-produk");
const jumlahKeranjang = document.getElementById("jumlah-keranjang");
const tombolFilter = document.querySelectorAll(".filter-tombol");
const overlay = document.getElementById("overlay");
const isiKeranjang = document.getElementById("isi-keranjang");
const totalHarga = document.getElementById("total-harga");
const formCheckout = document.getElementById("form-checkout");
const pesanSukses = document.getElementById("pesan-sukses");

// Keranjang = array berisi { index produk, jumlah }
let keranjang = [];

// ===== 3. FORMAT RUPIAH =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 4. TAMPILKAN PRODUK =====
function tampilkanProduk(merekDipilih) {
  daftarProduk.innerHTML = "";

  produk.forEach(function (item, index) {
    if (merekDipilih !== "semua" && item.merek !== merekDipilih) {
      return;
    }
    daftarProduk.innerHTML += `
      <div class="kartu">
        <span class="kartu-merek">${item.merek}</span>
        <img class="kartu-gambar" src="${item.gambar}" alt="${item.nama}">
        <h3>${item.nama}</h3>
        <p class="kartu-harga">${formatRupiah(item.harga)}</p>
        <button class="kartu-tombol" onclick="tambahKeKeranjang(${index})">
          Tambah ke keranjang
        </button>
      </div>
    `;
  });
}

// ===== 5. TAMBAH KE KERANJANG =====
function tambahKeKeranjang(index) {
  // cek apakah produk ini sudah ada di keranjang
  const sudahAda = keranjang.find(function (k) { return k.index === index; });

  if (sudahAda) {
    sudahAda.jumlah++;               // kalau sudah ada, tambah jumlahnya
  } else {
    keranjang.push({ index: index, jumlah: 1 }); // kalau belum, masukkan baru
  }
  tampilkanKeranjang();
  bukaKeranjang();
}

// ===== 6. UBAH JUMLAH (+ / -) =====
function ubahJumlah(posisi, perubahan) {
  keranjang[posisi].jumlah += perubahan;
  // kalau jumlah jadi 0, hapus dari keranjang
  if (keranjang[posisi].jumlah <= 0) {
    keranjang.splice(posisi, 1);
  }
  tampilkanKeranjang();
}

// ===== 7. TAMPILKAN ISI KERANJANG =====
function tampilkanKeranjang() {
  isiKeranjang.innerHTML = "";
  let total = 0;
  let totalBarang = 0;

  if (keranjang.length === 0) {
    isiKeranjang.innerHTML = "<p>Keranjang masih kosong. Pilih produk dulu.</p>";
  }

  keranjang.forEach(function (k, posisi) {
    const item = produk[k.index];
    const subtotal = item.harga * k.jumlah;
    total += subtotal;
    totalBarang += k.jumlah;

    isiKeranjang.innerHTML += `
      <div class="item">
        <img class="item-gambar" src="${item.gambar}" alt="${item.nama}">
        <div class="item-info">
          <strong>${item.nama}</strong><br>
          ${formatRupiah(subtotal)}
        </div>
        <div class="item-jumlah">
          <button onclick="ubahJumlah(${posisi}, -1)">-</button>
          ${k.jumlah}
          <button onclick="ubahJumlah(${posisi}, 1)">+</button>
        </div>
      </div>
    `;
  });

  totalHarga.textContent = formatRupiah(total);
  jumlahKeranjang.textContent = totalBarang;
  // form checkout hanya muncul kalau keranjang ada isinya
  formCheckout.style.display = keranjang.length > 0 ? "flex" : "none";
}

// ===== 8. BUKA / TUTUP PANEL =====
function bukaKeranjang() {
  overlay.classList.add("tampil");
  pesanSukses.classList.remove("tampil");
  tampilkanKeranjang();
}

function tutupKeranjang() {
  overlay.classList.remove("tampil");
}

// ===== 9. CHECKOUT =====
formCheckout.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload

  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const bayar = document.getElementById("bayar").value;
  const total = totalHarga.textContent;

  pesanSukses.innerHTML = `
    <h3>Pesanan berhasil dibuat</h3>
    <p>Terima kasih, ${nama}.</p>
    <p>Total bayar: <strong>${total}</strong> lewat ${bayar}.</p>
    <p>Barang dikirim ke: ${alamat}</p>
  `;
  pesanSukses.classList.add("tampil");

  // kosongkan keranjang dan form
  keranjang = [];
  formCheckout.reset();
  tampilkanKeranjang();
});

// ===== 10. FILTER MEREK =====
tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    tombolFilter.forEach(function (t) { t.classList.remove("aktif"); });
    tombol.classList.add("aktif");
    tampilkanProduk(tombol.dataset.merek);
  });
});

// ===== 11. JALANKAN SAAT HALAMAN DIBUKA =====
tampilkanProduk("semua");
tampilkanKeranjang();
