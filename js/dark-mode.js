const knop = document.querySelector("#modus-knop");
const modusTekst = document.querySelector("[data-modus-tekst]");


const opgeslagenThema = localStorage.getItem("thema");
if (
    opgeslagenThema === "dark" ||
    (!opgeslagenThema && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
    document.documentElement.classList.add("dark");
}

function werkKnopBij() {
    const isDonker = document.documentElement.classList.contains("dark");
    if (modusTekst) {
        modusTekst.textContent = isDonker ? "Lichte modus" : "Donkere modus";
    }
}

werkKnopBij();


if (knop) {
    knop.addEventListener("click", () => {
        const isDonker = document.documentElement.classList.toggle("dark");
        localStorage.setItem("thema", isDonker ? "dark" : "light");
        werkKnopBij();
    });
}