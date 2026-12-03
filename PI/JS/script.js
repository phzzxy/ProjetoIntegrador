
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (!loader) return;

    setTimeout(() => {
        loader.classList.add("finalizado");

        setTimeout(() => {
            loader.remove();
        }, 700);

    }, 1200);
});

 
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const menuFundo = document.getElementById("menuFundo");
 
function abrirMenu() {
    navbar.classList.add("ativo");
    menuFundo.classList.add("ativo");
 
    menu.innerHTML = "✕";
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Fechar menu");
 
    document.body.style.overflow = "hidden";
}
 
function fecharMenu() {
    navbar.classList.remove("ativo");
    menuFundo.classList.remove("ativo");
 
    menu.innerHTML = "☰";
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menu");
 
    document.body.style.overflow = "";
}
 
menu.addEventListener("click", () => {
    if (navbar.classList.contains("ativo")) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});
 
menuFundo.addEventListener("click", fecharMenu);
 
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", fecharMenu);
});
 
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharMenu();
    }
});
 