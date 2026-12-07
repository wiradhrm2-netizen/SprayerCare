
const SPRAYERCARE_WHATSAPP = "6282228266317";

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");
  const form = document.getElementById("serviceForm");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  menuToggle?.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  if (form && submitButton) {
    submitButton.addEventListener("click", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const nama = form.querySelector('[name="name"]').value.trim();
      const nomor = form.querySelector('[name="phone"]').value.trim();
      const kendala = form.querySelector('[name="need"]').value.trim();

      const pesan =
        "Halo SprayerCare, saya ingin konsultasi servis sprayer elektrik.\n\n" +
        "Nama: " + nama + "\n" +
        "Nomor WhatsApp: " + nomor + "\n" +
        "Kendala: " + kendala + "\n\n" +
        "Mohon informasi lebih lanjut. Terima kasih.";

      const url = "https://api.whatsapp.com/send?phone=" +
        SPRAYERCARE_WHATSAPP +
        "&text=" + encodeURIComponent(pesan);

      window.location.assign(url);
    });
  }
});
