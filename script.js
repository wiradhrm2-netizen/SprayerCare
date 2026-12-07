
const SPRAYERCARE_WHATSAPP = "6282228266317";

document.addEventListener("DOMContentLoaded", () => {
  // Navigasi mobile
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Tahun otomatis
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Formulir layanan
  const serviceForm = document.getElementById("serviceForm");

  serviceForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!serviceForm.reportValidity()) return;

    const data = new FormData(serviceForm);

    const nama = data.get("name");
    const nomor = data.get("phone");
    const kendala = data.get("need");

    const pesan = 
`Halo SprayerCare, saya ingin konsultasi servis sprayer elektrik.

Nama: ${nama}
Nomor WhatsApp: ${nomor}
Kendala: ${kendala}

Mohon informasi lebih lanjut. Terima kasih.`;

    const url = 
      "https://wa.me/" + SPRAYERCARE_WHATSAPP +
      "?text=" + encodeURIComponent(pesan);

    // Arahkan langsung ke WhatsApp
    window.location.href = url;
  });
});
