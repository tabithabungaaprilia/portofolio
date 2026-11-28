const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Menampilkan tombol "kembali ke atas" setelah halaman digulir.
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
  const toggleBackToTop = () => {
    // Tombol muncul jika halaman sudah digulir lebih dari 400px.
    backToTopButton.classList.toggle("show", window.scrollY > 400);
  };

  // Cek sekali saat halaman dimuat, lalu setiap kali halaman digulir.
  toggleBackToTop();
  window.addEventListener("scroll", toggleBackToTop, { passive: true });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

const navigationLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navigationMenu = document.getElementById("mainNav");

if (navigationMenu) {
  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navigationMenu.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navigationMenu);
        collapse.hide();
      }
    });
  });
}
