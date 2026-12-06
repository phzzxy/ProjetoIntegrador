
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

const formReserva = document.querySelector("form-reserva");

if (formReserva) {
    formReserva.addEventListener("submit", async (e) => {
        e.preventDefault();

        const dados = {
            nome: document.getElementById("nome").value,
            data_reserva: document.getElementById("data").value,
            horario: document.getElementById("horario").value,
            pessoas: document.getElementById("pessoas").value,
            observacoes: document.getElementById("observacoes").value
        };

        try {
            const resposta = await fetch("/api/reservas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (!resposta.ok) {
                alert(resultado.mensagem || "Erro ao fazer reserva.");
                return;
            }

            alert("Reserva confirmada com sucesso!");
            formReserva.reset();
        } catch (erro) {
            alert("Não foi possível conectar ao servidor.");
        }
    });
}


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

const form = document.getElementById('form-feedback');
const msg = document.getElementById('msg-ok');

form.addEventListener('submit', function (e) {
    e.preventDefault();


 fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json'}
 }).then(() => {
    msg.classList.add("mostrar");
    form.reset();
   });

});
