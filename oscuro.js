const botonNoche = document.getElementById("btnNoche");
const body = document.body;

if (botonNoche) {
    botonNoche.addEventListener("click", () => {
        body.classList.toggle("modo-oscuro");
        const icono = botonNoche.querySelector("span");
        if (body.classList.contains("modo-oscuro")) {
            icono.textContent = "☀️";
        } else {
            icono.textContent = "🌙";
        }
    });
}
