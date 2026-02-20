let contador = 0;

// PANEL
let panel = document.createElement("div");
panel.id = "alerta-panel";
panel.innerHTML = "<h2>⚠ ALERTA DE TOXICIDAD ⚠</h2><p>Zona contaminada detectada</p>";
document.body.appendChild(panel);

// CLICK = CREAR OBJETOS
window.addEventListener("click", () => {

    let geo = new THREE.BoxGeometry();
    let mat = new THREE.MeshStandardMaterial({ color: 0xff0000 });

    let obj = new THREE.Mesh(geo, mat);

    obj.position.x = (Math.random() * 4) - 2;
    obj.position.y = (Math.random() * 4) - 2;

    scene.add(obj);

    contador++;

    // ACTIVAR EVENTO
    if (contador >= 3) {
        activarEvento();
    }

});

function activarEvento() {
    panel.style.display = "block";

    let objetivo = 3;

    let interval = setInterval(() => {
        light.intensity += 0.2;
        if (light.intensity >= objetivo) {
            clearInterval(interval);
        }
    }, 50);
}