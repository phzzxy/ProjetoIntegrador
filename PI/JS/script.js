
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



const formFeedback = document.getElementById("formFeedback");
const listaFeedbacks = document.getElementById("listaFeedbacks");

async function carregarFeedbacks() {
    if (!listaFeedbacks) return;

    try {
        const resposta = await fetch("/api/feedback");
        const feedbacks = await resposta.json();

        listaFeedbacks.innerHTML = "";

        feedbacks.forEach((item) => {
            const card = document.createElement("div");
            card.style.cssText = "background:#1e1e1e;color:#fff;padding:12px;margin-top:12px;border-radius:8px;";
            card.innerHTML = `<strong>${item.nome}</strong><p style="margin-top:6px;">${item.feedback}</p>`;
            listaFeedbacks.appendChild(card);
        });
    } catch (erro) {
        console.error("Erro ao carregar feedbacks:", erro);
    }
}

if (formFeedback) {
    carregarFeedbacks();

    formFeedback.addEventListener("submit", async (e) => {
        e.preventDefault();

        const dados = {
            nome: document.getElementById("nome").value,
            email: document.getElementById("email").value,
            feedback: document.getElementById("textareaFeedback").value
        };

        try {
            const resposta = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (!resposta.ok) {
                alert(resultado.mensagem || "Erro ao enviar feedback.");
                return;
            }

            alert("Obrigado pelo seu feedback!");
            formFeedback.reset();
            carregarFeedbacks();
        } catch (erro) {
            alert("Não foi possível conectar ao servidor.");
        }
    });
}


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

emailjs.init({ publicKey: "GyOgqt4UgHromntP1" });

const formReserva = document.querySelector(".form-reserva");

if (formReserva) {
    formReserva.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const data_reserva = document.getElementById("data").value;
        const horario = document.getElementById("horario").value;
        const pessoas = document.getElementById("pessoas").value;
        const observacoes = document.getElementById("observacoes").value;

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

            await emailjs.send("service_9x6ws4z"
                , "template_fl4naig", {
                nome: nome,
                email: email,
                data: data_reserva,
                horario: horario,
                pessoas: pessoas,
                observacoes: observacoes || "Nenhuma"
            });

            alert("Reserva confirmada! Enviamos os detalhes para o seu e-mail.");
            formReserva.reset();
        } catch (erro) {
            console.error(erro);
            alert("Ocorreu um erro ao finalizar sua reserva. Tente novamente.");
        }
    });
}
