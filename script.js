/* =========================
   RSVP - GOOGLE SHEETS
========================= */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzQBmzErDI5xslJPD2HZ_Tooy0ZVWK1lwXMeZ2Nm3Vj0maqXHzWzgKDw6O10xiLL8Zo/exec";


/* =========================
   FORMULÁRIO
========================= */

const rsvpForm = document.getElementById("rsvp-form");
const rsvpMessage = document.getElementById("rsvp-message");
const rsvpButton = rsvpForm.querySelector('button[type="submit"]');


rsvpForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const presencaElement = document.querySelector(
        'input[name="presenca"]:checked'
    );

    const mensagem = document.getElementById("mensagem").value.trim();


    if (!presencaElement) {

        rsvpMessage.textContent =
            "Por favor, selecione sua resposta.";

        return;

    }


    const presenca = presencaElement.value;


    const dados = new URLSearchParams();

    dados.append("nome", nome);
    dados.append("presenca", presenca);
    dados.append("mensagem", mensagem);


    rsvpButton.disabled = true;

    rsvpButton.textContent = "ENVIANDO...";

    rsvpMessage.textContent = "";


    try {

        await fetch(GOOGLE_SCRIPT_URL, {

            method: "POST",

            body: dados,

            mode: "no-cors"

        });


        if (presenca === "Sim, estarei presente") {

            rsvpMessage.textContent =
                `Que alegria, ${nome}! Sua confirmação foi enviada. Estamos esperando você com muito amor.`;

        } else {

            rsvpMessage.textContent =
                `Obrigada por nos responder, ${nome}. Sentiremos sua falta!`;

        }


        rsvpForm.reset();


    } catch (erro) {

        rsvpMessage.textContent =
            "Não foi possível enviar. Tente novamente.";

        console.error("Erro no envio:", erro);


    } finally {

        rsvpButton.disabled = false;

        rsvpButton.textContent =
            "CONFIRMAR PRESENÇA";

    }

});