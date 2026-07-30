const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");
const mensaje = document.getElementById("mensaje");

botonSi.addEventListener("click", function () {
    mensaje.textContent = "Muchas gracias, me alegra que quieras ser mi novia. ¡Espero que podamos pasar un buen rato juntos!";
});

botonNo.addEventListener("click", function () {
    mensaje.textContent = "Está bien. Gracias por tu honestidad. Espero que podamos seguir siendo amigos.";
});