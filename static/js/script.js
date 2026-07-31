const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});



const formularioReserva = document.querySelector(".formulario-reserva form");
const mensajeReserva = document.querySelector("#mensaje-reserva");

if (formularioReserva && mensajeReserva) {
    formularioReserva.addEventListener("submit", function (e) {

        e.preventDefault();

        mensajeReserva.style.display = "block";
        mensajeReserva.textContent =
            "✅ ¡Gracias! Hemos recibido tu solicitud de reserva. Muy pronto nos pondremos en contacto contigo para confirmar la disponibilidad.";
            setTimeout(() =>{
                mensajeReserva.style.display ="none";},4000);

        formularioReserva.reset();
    });
}