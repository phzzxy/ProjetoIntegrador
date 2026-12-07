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

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "GyOgqt4UgHromntP1"
    });
}

const formReserva = document.querySelector(".form-reserva");

if (formReserva) {

    formReserva.addEventListener("submit", async (e) => {
        e.preventDefault();

        const dados = {
            nome: document.getElementById("nome").value.trim(),
            email: document.getElementById("email").value.trim(),
            data_reserva: document.getElementById("data").value,
            horario: document.getElementById("horario").value,
            pessoas: document.getElementById("pessoas").value,
            observacoes: document.getElementById("observacoes").value.trim()
        };

        try {
            const resposta = await fetch("/api/reservas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (!resposta.ok) {
                alert(resultado.mensagem || "Erro ao fazer reserva.");
                return;
            }

            let emailEnviado = false;

            try {
                if (typeof emailjs === "undefined") {
                    throw new Error("Biblioteca EmailJS não carregada.");
                }

                await emailjs.send(
                    "service_9x6ws4z",
                    "template_fl4naig",
                    {
                        nome: dados.nome,
                        email: dados.email,
                        data: dados.data_reserva,
                        horario: dados.horario,
                        pessoas: dados.pessoas,
                        observacoes: dados.observacoes || "Nenhuma"
                    }
                );

                emailEnviado = true;

            } catch (erroEmail) {
                console.error("Erro ao enviar e-mail:", erroEmail);
            }

            if (emailEnviado) {
                alert(
                    `Reserva confirmada com sucesso!\nNúmero da reserva: ${resultado.id}\nA confirmação foi enviada para seu e-mail.`
                );
            } else {
                alert(
                    `Sua reserva foi salva com sucesso!\nNúmero da reserva: ${resultado.id}\nPorém, não foi possível enviar o e-mail de confirmação.`
                );
            }

            formReserva.reset();

        } catch (erro) {
            console.error("Erro na reserva:", erro);

            alert("Não foi possível conectar ao servidor. Verifique se o backend está ativo.");
        }
    });
}

const formFeedback = document.getElementById("formFeedback");
const listaFeedbacks = document.getElementById("listaFeedbacks");
const conF = document.getElementById("msg-ok");


async function carregarFeedbacks() {

    if (!listaFeedbacks) return;

    try {
        const resposta = await fetch("/api/feedback");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar feedbacks.");
        }

        const feedbacks = await resposta.json();

        listaFeedbacks.innerHTML = "";

        feedbacks.forEach((item) => {

            const card = document.createElement("div");

            card.style.cssText =
                "background:#1e1e1e;color:#fff;padding:12px;margin-top:12px;border-radius:8px;";

            const nome = document.createElement("strong");
            nome.textContent = item.nome;

            const texto = document.createElement("p");
            texto.style.marginTop = "6px";
            texto.textContent = item.feedback;

            card.appendChild(nome);
            card.appendChild(texto);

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
            nome: document.getElementById("nome").value.trim(),
            email: document.getElementById("email").value.trim(),
            feedback: document.getElementById("textareaFeedback").value.trim()
        };

        try {
            const resposta = await fetch("/api/feedback", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (!resposta.ok) {
                alert(resultado.mensagem || "Erro ao enviar feedback.");
                return;
            }

            if (conF) {
                conF.textContent = "Obrigado! Seu feedback foi enviado!";
                conF.style.display = "block";
            }

            formFeedback.reset();

            await carregarFeedbacks();

        } catch (erro) {
            console.error("Erro:", erro);
            alert("Não foi possível conectar ao servidor.");
        }
    });
}

const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const menuFundo = document.getElementById("menuFundo");

if (menu && navbar && menuFundo) {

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
}
