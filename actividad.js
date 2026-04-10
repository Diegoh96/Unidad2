// Función principal
function mostrarMensajes() {

    // 1. ALERTA EMERGENTE
    alert("NOOOOO! se Murio :c");

    // 2. MENSAJE EN EL DOCUMENTO (DOM)
    const mensaje = document.getElementById("mensaje");
    mensaje.textContent = "Hola Mundo mostrando en p"; // mostrando en <p>

    // 3. CONSOLA
    console.log("Bienvenidos "); // mostrado en consola
    console.log("Hola Mundo "); // mostrado en consola
 

    // 4. MENSAJE EN DIV
    const contenedor = document.getElementById("contenedor");
    contenedor.textContent = "Hola Mundo mostrando en DIV"; // mostrado en DIV
}