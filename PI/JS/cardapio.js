
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navegacao = document.getElementById("navegacao");
    const menuOverlay = document.getElementById("menuOverlay");

    function abrirMenu() {
        navegacao.classList.add("aberto");
        menuOverlay.classList.add("aberto");
        document.body.classList.add("menu-aberto");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu");
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    function fecharMenu() {
        navegacao.classList.remove("aberto");
        menuOverlay.classList.remove("aberto");
        document.body.classList.remove("menu-aberto");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    if (menuToggle && navegacao && menuOverlay) {

        menuToggle.addEventListener("click", () => {
            const aberto = navegacao.classList.contains("aberto");

            if (aberto) {
                fecharMenu();
            } else {
                abrirMenu();
            }
        });

        menuOverlay.addEventListener("click", fecharMenu);

        navegacao.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", fecharMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                fecharMenu();
            }
        });
    }

    function rolarAte(elemento, duracao = 950) {

        if (!elemento) return;

        const inicio = window.scrollY;
        const destino =
            elemento.getBoundingClientRect().top +
            window.scrollY - 20;

        const distancia = destino - inicio;

        const movimentoReduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (movimentoReduzido || Math.abs(distancia) < 5) {
            window.scrollTo(0, destino);
            return;
        }

        let inicioTempo = null;

        function animar(tempoAtual) {

            if (!inicioTempo) {
                inicioTempo = tempoAtual;
            }

            const progresso = Math.min(
                (tempoAtual - inicioTempo) / duracao,
                1
            );

            const suavizacao = progresso < 0.5
                ? 4 * progresso * progresso * progresso
                : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

            window.scrollTo(
                0,
                inicio + distancia * suavizacao
            );

            if (progresso < 1) {
                requestAnimationFrame(animar);
            }
        }

        requestAnimationFrame(animar);
    }

    const linksInternos = document.querySelectorAll('a[href^="#"]');

    linksInternos.forEach(link => {

        link.addEventListener("click", event => {

            const destino = link.getAttribute("href");

            if (!destino || destino === "#") return;

            const elemento = document.querySelector(destino);

            if (!elemento) return;

            event.preventDefault();

            if (navegacao && navegacao.classList.contains("aberto")) {
                fecharMenu();
            }

            rolarAte(elemento, 950);

            history.replaceState(null, "", destino);
        });
    });

    const secoes = [
        "pratos",
        "porcoes",
        "bebidas",
        "sobremesas"
    ];

    const linksCategorias = document.querySelectorAll(".categoria-link");

    if ("IntersectionObserver" in window) {

        const observador = new IntersectionObserver(entradas => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    linksCategorias.forEach(link => {

                        const corresponde =
                            link.getAttribute("href") ===
                            `#${entrada.target.id}`;

                        link.classList.toggle(
                            "selecionada",
                            corresponde
                        );
                    });
                }
            });

        }, {
            root: null,
            threshold: 0.15,
            rootMargin: "-20% 0px -55% 0px"
        });

        secoes.forEach(id => {

            const secao = document.getElementById(id);

            if (secao) {
                observador.observe(secao);
            }
        });
    }

});

