document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const config = window.NUSACORE_CONFIG || {};
  const wa = (config.whatsapp || "").replace(/\D/g, "");
  const email = config.email || "";
  const waLink = document.getElementById("whatsapp-link");
  const emailLink = document.getElementById("email-link");

  if (waLink) {
    if (wa && !wa.includes("X")) {
      const message = encodeURIComponent("Halo NusaCore, saya ingin berkonsultasi mengenai kebutuhan IT untuk bisnis saya.");
      waLink.href = `https://wa.me/${wa}?text=${message}`;
    } else {
      waLink.href = "https://wa.me/";
      waLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Silakan isi nomor WhatsApp bisnis pada file assets/config.js terlebih dahulu.");
      });
    }
  }
  if (emailLink) {
    if (email && !email.includes("example")) {
      emailLink.href = `mailto:${email}?subject=${encodeURIComponent("IT Requirement - NusaCore")}`;
    } else {
      emailLink.href = "#";
      emailLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Silakan isi email bisnis pada file assets/config.js terlebih dahulu.");
      });
    }
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
