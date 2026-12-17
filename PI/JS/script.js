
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

if (menu && navbar && menuFundo) {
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
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        fecharMenu();
    }
});

const formReserva = document.querySelector(".form-reserva");

if (formReserva && window.emailjs) {
    emailjs.init({ publicKey: "GyOgqt4UgHromntP1" });
}

if (formReserva) {
    formReserva.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const data_reserva = document.getElementById("data").value;
        const horario = document.getElementById("horario").value;
        const pessoas = document.getElementById("pessoas").value;
        const observacoes = document.getElementById("observacoes").value;
        const aviso = document.getElementById("aviso")

        try {
            const resposta = await fetch("/api/reservas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome,
                    data_reserva,
                    horario,
                    pessoas,
                    observacoes
                })
            });

            if (!resposta.ok) {
                throw new Error("Erro ao salvar no banco.");
            }

            if (window.emailjs) {
                try {
                    await emailjs.send("service_9x6ws4z", "template_fl4naig", {
                        nome,
                        email,
                        data: data_reserva,
                        horario,
                        pessoas,
                        observacoes: observacoes || "Nenhuma"
                    });
                    console.log("Reserva confirmada! Os detalhes também foram enviados para o seu e-mail.");
                    aviso.style.display = "block"
                    aviso.style.color = "#C49A59"
                    aviso.style.fontSize = "16px"
                } catch (erroEmail) {
                    console.error("A reserva foi salva, mas o e-mail não pôde ser enviado:", erroEmail);
                    alert("Reserva salva com sucesso! Não foi possível enviar o e-mail de confirmação.");
                }
            } else {
                alert("Reserva realizada com sucesso!");
            }

            formReserva.reset();
        } catch (erro) {
            console.error(erro);
            alert("Ocorreu um erro ao finalizar sua reserva. Tente novamente.");
        }
    });
}
