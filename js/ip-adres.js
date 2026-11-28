const ipElement = document.getElementById("ip-adres");
const apiUrl = "https://api.ipify.org?format=json";

async function toonPubliekIp() {
    if (!ipElement) {
        return;
    }

    ipElement.textContent = "IP-adres ophalen...";

    try {
        const respons = await fetch(apiUrl);

        if (!respons.ok) {
            throw new Error("Netwerkfout bij het ophalen van het IP-adres");
        }

        const gegevens = await respons.json();

        if (!gegevens || !gegevens.ip) {
            ipElement.textContent = "Geen IP-adres beschikbaar.";
            return;
        }

        ipElement.textContent = gegevens.ip;
    } catch (fout) {
        console.error(fout);
        ipElement.textContent =
            "Het IP-adres kon niet worden opgehaald. Probeer het later opnieuw";
    }
}

document.addEventListener("DOMContentLoaded", toonPubliekIp);