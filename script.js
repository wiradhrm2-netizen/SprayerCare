
// KONFIGURASI WHATSAPP SPRAYERCARE
const SPRAYERCARE_WHATSAPP = "6282228266317";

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

