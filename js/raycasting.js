const raycaster = new THREE.Raycaster();
const center = new THREE.Vector2(0, 0);

let tiempoInicio = null;
let activado = false;

function detectarMirada() {
    raycaster.setFromCamera(center, camera);
    const intersects = raycaster.intersectObjects([zonaCritica]);

    if (intersects.length > 0) {
        if (!tiempoInicio) {
            tiempoInicio = Date.now();
        }

        if (Date.now() - tiempoInicio > 3000 && !activado) { // 3 seg para pruebas
            activarNarrativa();
            activado = true;
        }

    } else {
        tiempoInicio = null;
        activado = false;
        if (typeof resetNarrativa === "function") resetNarrativa();
    }
}

function activarNarrativa() {
    const p = document.getElementById("panel-narrativa");
    if (p) p.style.display = "block";

    // transición suave luz (Efecto Alarma)
    let objetivo = 3;
    let intervalo = setInterval(() => {
        light.color.setHex(0xff0000); // Cambiar a Rojo
        light.intensity += 0.2;
        if (light.intensity >= objetivo) {
            clearInterval(intervalo);
        }
    }, 50);
}

// Resetear panel cuando se deja de mirar
function resetNarrativa() {
    const p = document.getElementById("panel-narrativa");
    if (p) p.style.display = "none";
    light.color.setHex(0x00ffff); // Volver a Cian
    light.intensity = 2;
}