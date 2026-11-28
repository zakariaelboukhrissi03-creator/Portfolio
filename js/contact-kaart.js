document.addEventListener("DOMContentLoaded", () => {
    const kaartEl = document.getElementById("kaart");
    if (!kaartEl || typeof L === "undefined") return;

    // Coördinaten (standaard Antwerpen / AP Hogeschool - pas gerust aan naar jouw locatie)
    const lat = 51.1761;
    const lng = 4.3484;

    const map = L.map("kaart").setView([lat, lng], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap-bijdragers",
    }).addTo(map);

    L.marker([lat, lng])
        .addTo(map)
        .bindPopup("Zakaria El Boukhrissi")
        .openPopup();
});