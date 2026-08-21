const btnNo = document.getElementById('btn-no');

// En celular usamos 'touchstart' (cuando toca la pantalla) 
// y 'mouseover' (por si lo abre en computadora)
function moverBoton() {
    // Calcula posiciones al azar dentro de la pantalla del teléfono
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
}

btnNo.addEventListener('mouseover', moverBoton);
btnNo.addEventListener('touchstart', moverBoton);

function aceptar() {
    alert("¡Gracias! u.u\n\nDe verdad muchas gracias por entender, te prometo que intentaré mejorar y no ponerme tan whatafok. ¡Te quiero mucho! ✨");
}
