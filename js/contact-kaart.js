const kaart = L.map("kaart").setView([51.1761, 4.3484], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);


const logo = L.icon({
    iconUrl: "fotos/icon.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.1761, 4.3484], { icon: logo, alt: "Locatie Zakaria El Boukhrissi", title: "Zakaria El Boukhrissi" })
    .addTo(kaart)
    .bindPopup("Zakaria El Boukhrissi")
    .openPopup();