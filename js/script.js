function toggleMenu() {
    const menu = document.getElementById("menuMobile");
    menu.classList.toggle("active");
}

// Atualiza o ano no footer automaticamente
const anoSpan = document.getElementById('ano-atual');
if (anoSpan) {
  anoSpan.textContent = new Date().getFullYear();
}
