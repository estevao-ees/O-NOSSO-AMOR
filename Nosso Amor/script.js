const SENHA_CORRETA = "280526";
const FRASE_ROMANTICA = "🌹 Cada batida do meu coração sussurra o seu nome e o quanto eu te amo. 💘";
const TEXTO_BOAS_VINDAS = "SEJA BEM-VINDA MEU AMOR";

const telaCarregamento = document.getElementById("tela-carregamento");
const coracaoPreenchimento = document.getElementById("coracao-preenchimento");
const porcentagemCarga = document.getElementById("porcentagem-carga");
const barraCargaProgresso = document.getElementById("barra-carga-progresso");

const telaBoasVindas = document.getElementById("tela-boas-vindas");
const tituloBoasVindas = document.getElementById("titulo-boas-vindas");
const telaSenha = document.getElementById("tela-senha");

const pinBoxes = Array.from(document.querySelectorAll(".pin-box"));
const pinGrupo = document.getElementById("pin-grupo");
const btnDesbloquear = document.getElementById("btn-desbloquear");
const msgErro = document.getElementById("msg-erro");
const conteudoPrincipal = document.getElementById("conteudo-principal");
const btnCartaSecreta = document.getElementById("btn-carta-secreta");
const cartaSecreta = document.getElementById("carta-secreta");
const modalFoto = document.getElementById("modal-foto");
const imgAmpliada = document.getElementById("img-ampliada");
const legendaAmpliada = document.getElementById("legenda-ampliada");
const fecharModal = document.getElementById("fechar-modal");

// Constrói cada letra a partir de farelos luminosos em sequência
function animarBoasVindasComFarelos(onConcluir) {
    tituloBoasVindas.innerHTML = "";
    const palavras = TEXTO_BOAS_VINDAS.split(" ");
    const letrasSlots = [];

    palavras.forEach((palavra) => {
        const spanPalavra = document.createElement("span");
        spanPalavra.className = "palavra-boas-vindas";

        Array.from(palavra).forEach((char) => {
            const slot = document.createElement("span");
            slot.className = "letra-slot";

            const letraSpan = document.createElement("span");
            letraSpan.className = "letra-construida";
            letraSpan.textContent = char;

            slot.appendChild(letraSpan);
            spanPalavra.appendChild(slot);
            letrasSlots.push({ slot, letraSpan });
        });

        tituloBoasVindas.appendChild(spanPalavra);
    });

    const intervaloLetra = 165;

    letrasSlots.forEach(({ slot, letraSpan }, index) => {
        const atraso = index * intervaloLetra;

        setTimeout(() => {
            // Gera farelos ao redor do espaço da letra que convergem até formar a letra
            const totalFarelos = 16;
            for (let f = 0; f < totalFarelos; f++) {
                const farelo = document.createElement("span");
                farelo.className = "farelo-letra";

                const angulo = (Math.PI * 2 * f) / totalFarelos + (Math.random() * 0.45 - 0.225);
                const distancia = 22 + Math.random() * 34;
                const dx = Math.cos(angulo) * distancia;
                const dy = Math.sin(angulo) * distancia;
                const tamanho = (4 + Math.random() * 4.5).toFixed(1) + "px";
                const duracao = (0.52 + Math.random() * 0.26).toFixed(2) + "s";

                farelo.style.setProperty("--dx", dx.toFixed(1) + "px");
                farelo.style.setProperty("--dy", dy.toFixed(1) + "px");
                farelo.style.setProperty("--tamanho-farelo", tamanho);
                farelo.style.setProperty("--duracao-farelo", duracao);
                farelo.style.animationDelay = (Math.random() * 0.14).toFixed(2) + "s";

                slot.appendChild(farelo);

                setTimeout(() => farelo.remove(), 900);
            }

            // Revela a letra enquanto os farelos se juntam
            setTimeout(() => {
                letraSpan.classList.add("pronta");
            }, 140);
        }, atraso);
    });

    const tempoTotalAnimacao = letrasSlots.length * intervaloLetra + 1450;
    setTimeout(() => {
        if (typeof onConcluir === "function") {
            onConcluir();
        }
    }, tempoTotalAnimacao);
}

// Anima o coração carregando antes de mostrar "SEJA BEM-VINDA MEU AMOR"
function iniciarCarregamentoCoracao() {
    let progresso = 0;

    const timer = setInterval(() => {
        progresso += 1;
        if (progresso > 100) {
            progresso = 100;
        }

        porcentagemCarga.textContent = progresso + "%";
        barraCargaProgresso.style.width = progresso + "%";

        const novoY = 110 - (progresso * 1.1);
        coracaoPreenchimento.setAttribute("y", novoY.toFixed(1));

        if (progresso >= 100) {
            clearInterval(timer);

            setTimeout(() => {
                telaCarregamento.classList.add("sair");

                setTimeout(() => {
                    telaCarregamento.classList.add("escondido");
                    telaBoasVindas.classList.remove("escondido");

                    animarBoasVindasComFarelos(() => {
                        telaBoasVindas.classList.add("sair");

                        setTimeout(() => {
                            telaBoasVindas.classList.add("escondido");
                            telaSenha.classList.remove("escondido");
                            if (pinBoxes.length > 0) {
                                pinBoxes[0].focus();
                            }
                        }, 650);
                    });
                }, 450);
            }, 350);
        }
    }, 110);
}

window.addEventListener("DOMContentLoaded", () => {
    iniciarCarregamentoCoracao();
});

pinBoxes.forEach((box, idx) => {
    box.addEventListener("input", (e) => {
        const valorLimpo = e.target.value.replace(/\D/g, "");
        e.target.value = valorLimpo.slice(-1);

        if (e.target.value && idx < pinBoxes.length - 1) {
            pinBoxes[idx + 1].focus();
        }

        if (lerSenhaDigitada().length === 6) {
            validarSenha();
        }
    });

    box.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !box.value && idx > 0) {
            pinBoxes[idx - 1].focus();
        } else if (e.key === "Enter") {
            validarSenha();
        }
    });

    box.addEventListener("paste", (e) => {
        e.preventDefault();
        const textoColado = (e.clipboardData || window.clipboardData)
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        textoColado.split("").forEach((digito, i) => {
            if (pinBoxes[i]) {
                pinBoxes[i].value = digito;
            }
        });

        if (textoColado.length === 6) {
            validarSenha();
        } else if (textoColado.length > 0) {
            pinBoxes[Math.min(textoColado.length, 5)].focus();
        }
    });
});

function lerSenhaDigitada() {
    return pinBoxes.map((b) => b.value).join("");
}

function validarSenha() {
    const digitada = lerSenhaDigitada();

    if (digitada === SENHA_CORRETA) {
        msgErro.textContent = "";
        telaSenha.classList.add("desbloqueada");
        conteudoPrincipal.classList.remove("escondido");

        setTimeout(() => {
            ativarAnimacoesSite();
            digitarFrase(FRASE_ROMANTICA);
        }, 250);
    } else {
        msgErro.textContent = "Senha incorreta, meu amor. Tente de novo 💘";
        pinGrupo.classList.remove("tremer");
        void pinGrupo.offsetWidth;
        pinGrupo.classList.add("tremer");

        pinBoxes.forEach((b) => (b.value = ""));
        pinBoxes[0].focus();
    }
}

btnDesbloquear.addEventListener("click", validarSenha);

function ativarAnimacoesSite() {
    const elementos = document.querySelectorAll(".animar-entrada, .entrar-esquerda, .entrar-direita");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visivel");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    elementos.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
            setTimeout(() => el.classList.add("visivel"), index * 110);
        } else {
            observer.observe(el);
        }
    });
}

function digitarFrase(texto) {
    const destino = document.getElementById("frase-digitada");
    destino.textContent = "";
    let i = 0;

    const intervalo = setInterval(() => {
        destino.textContent += texto.charAt(i);
        i++;
        if (i >= texto.length) {
            clearInterval(intervalo);
        }
    }, 42);
}

btnCartaSecreta.addEventListener("click", () => {
    cartaSecreta.classList.remove("escondido");
    btnCartaSecreta.classList.add("escondido");
});

document.querySelectorAll(".polaroid").forEach((card) => {
    card.addEventListener("click", () => {
        const imgCard = card.querySelector("img");
        const caminhoFoto = card.dataset.foto || (imgCard ? imgCard.getAttribute("src") : "");
        imgAmpliada.src = caminhoFoto;
        imgAmpliada.alt = imgCard ? imgCard.alt : "Foto ampliada";
        legendaAmpliada.textContent = card.dataset.legenda || "";
        modalFoto.classList.remove("escondido");
    });
});

fecharModal.addEventListener("click", () => {
    modalFoto.classList.add("escondido");
});

modalFoto.addEventListener("click", (e) => {
    if (e.target === modalFoto) {
        modalFoto.classList.add("escondido");
    }
});

function criarParticulaRomantica() {
    const container = document.getElementById("chuva-romantica");
    const particula = document.createElement("span");
    particula.classList.add("particula-amor");

    const simbolos = ["💘", "🌹", "💖", "💞", "💕", "🥂"];
    particula.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    particula.style.left = Math.random() * 100 + "vw";
    particula.style.fontSize = (Math.random() * 16 + 15) + "px";

    const duracao = Math.random() * 4 + 4.5;
    particula.style.animationDuration = duracao + "s";
    particula.style.opacity = (Math.random() * 0.55 + 0.45).toFixed(2);

    container.appendChild(particula);

    setTimeout(() => {
        particula.remove();
    }, duracao * 1000);
}

setInterval(criarParticulaRomantica, 520);

document.addEventListener("pointerdown", (e) => {
    const coracao = document.createElement("span");
    coracao.classList.add("coracao-clique");
    const opcoes = ["💘", "🌹", "💕", "💖"];
    coracao.textContent = opcoes[Math.floor(Math.random() * opcoes.length)];
    coracao.style.left = e.clientX + "px";
    coracao.style.top = e.clientY + "px";
    document.body.appendChild(coracao);

    setTimeout(() => coracao.remove(), 1100);
});