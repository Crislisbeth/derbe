let contraste = false;
let subtitulos = false;

// SUBTÍTULO
let sub = document.createElement("div");
sub.id = "subtitulo-panel";
sub.innerText = "🔈 Audio: Zona contaminada";
document.body.appendChild(sub);

// CONTRASTE
function activarContraste() {
    contraste = !contraste;

    scene.background = contraste
        ? new THREE.Color(0x000000)
        : new THREE.Color(0x222222);
}

// SUBTÍTULOS
function activarSubtitulos() {
    subtitulos = !subtitulos;
    sub.style.display = subtitulos ? "block" : "none";
}

// TECLADO
document.addEventListener("keydown", (e) => {
    if (e.key === "c") activarContraste();
    if (e.key === "s") activarSubtitulos();
});