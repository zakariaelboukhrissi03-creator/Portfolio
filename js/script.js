const jaartalVelden = document.querySelectorAll("[data-jaar]");
const huidigJaar = new Date().getFullYear();

for (const veld of jaartalVelden) {
    veld.textContent = huidigJaar;
}