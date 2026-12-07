// KONFIGURASI: isi nomor WhatsApp bisnis dengan format internasional tanpa tanda +.
// Contoh Indonesia: 62812xxxxxxxx. Biarkan kosong sampai nomor resmi tersedia.
const SPRAYERCARE_WHATSAPP = "";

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

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("serviceForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  if (!SPRAYERCARE_WHATSAPP) {
    document.getElementById("formHint").textContent =
      "Nomor WhatsApp bisnis belum diatur. Buka script.js, isi SPRAYERCARE_WHATSAPP dengan nomor resmi SprayerCare, lalu muat ulang halaman.";
    document.getElementById("formHint").classList.add("hint-warning");
    return;
  }

  const data = new FormData(form);
  const message = [
    "Halo SprayerCare, saya ingin konsultasi servis sprayer elektrik.",
    `Nama: ${data.get("name")}`,
    `Nomor WhatsApp: ${data.get("phone")}`,
    `Kendala: ${data.get("need")}`
  ].join("\n");
  const url = `https://wa.me/${SPRAYERCARE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
