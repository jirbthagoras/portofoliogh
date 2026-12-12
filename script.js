// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// 3. Mengisi tahun copyright secara otomatis sesuai tahun berjalan
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 4. Menampilkan sapaan saat tombol greeting di Hero diklik
const greetingBtn = document.getElementById("greeting-btn");
if (greetingBtn) {
  greetingBtn.addEventListener("click", () => {
    alert("Halo! Selamat datang di portofolio saya.");
  });
}
