const ipAdres = document.getElementById("ip-adres");

fetch("https://api.ipify.org?format=json")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(gegevens => {
        if (!gegevens.ip) {
            ipAdres.textContent = "Geen IP-adres beschikbaar.";
            return;
        }

        ipAdres.textContent = gegevens.ip;
    })
    .catch(fout => {
        ipAdres.textContent = "Het IP-adres kon niet worden opgehaald. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });