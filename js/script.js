
/* =====================================
   FORCA CÓSMICA - ASTRONOMIA
   ===================================== */

// PALAVRAS E DIFICULDADES

const niveis = [

    {
        nome: "EXPLORADOR",
        classe: "facil",

        palavras: [

            {
                palavra: "ASTROLABIO",
                dica: "Antigo instrumento usado para medir a posição dos astros.",
                explicacao: "O astrolábio foi muito utilizado na navegação e na astronomia para determinar a posição de estrelas e outros astros."
            },

            {
                palavra: "SEXTANTE",
                dica: "Instrumento utilizado para medir ângulos entre astros e o horizonte.",
                explicacao: "O sextante foi essencial para a navegação marítima, permitindo determinar posições por meio da observação dos astros."
            },

            {
                palavra: "TELESCOPIO",
                dica: "Instrumento que permite observar objetos muito distantes.",
                explicacao: "O telescópio coleta luz e permite estudar planetas, estrelas, galáxias e outros objetos celestes."
            }

        ]
    },

    {
        nome: "ASTRONOMO",
        classe: "medio",

        palavras: [

            {
                palavra: "HELIOMETRO",
                dica: "Instrumento usado para medir pequenas distâncias angulares entre astros.",
                explicacao: "O heliômetro foi utilizado em medições astronômicas de alta precisão, inclusive para estudar distâncias aparentes entre estrelas."
            },

            {
                palavra: "FOTOMETRO",
                dica: "Instrumento utilizado para medir a intensidade da luz.",
                explicacao: "Na astronomia, a fotometria permite estudar o brilho dos astros e suas variações luminosas."
            },

            {
                palavra: "ESPECTROGRAFO",
                dica: "Instrumento que registra e analisa o espectro da luz.",
                explicacao: "O espectrógrafo separa a luz em diferentes comprimentos de onda, ajudando a estudar a composição e as propriedades dos astros."
            }

        ]
    },

    {
        nome: "MESTRE COSMICO",
        classe: "dificil",

        palavras: [

            {
                palavra: "CORONOGRAFO",
                dica: "Instrumento que permite observar a coroa solar.",
                explicacao: "O coronógrafo bloqueia a luz direta do disco solar para facilitar a observação de estruturas próximas ao Sol."
            },

            {
                palavra: "ESPECTROHELIOGRAFO",
                dica: "Instrumento que produz imagens do Sol em comprimentos de onda específicos.",
                explicacao: "O espectro-heliógrafo permite observar detalhes da atividade solar, como regiões ativas e estruturas da atmosfera do Sol."
            },

            {
                palavra: "INTERFEROMETRO",
                dica: "Instrumento que combina ondas ou sinais para realizar medições precisas.",
                explicacao: "Na radioastronomia, interferômetros combinam sinais recebidos por diferentes antenas para obter observações de alta resolução."
            }

        ]
    }

];


/* =====================================
   ELEMENTOS DO HTML
   ===================================== */

const palavraElement = document.getElementById("palavra");
const dicaElement = document.getElementById("dica");
const tecladoElement = document.getElementById("teclado");
const errosElement = document.getElementById("erros");
const mensagemElement = document.getElementById("mensagem");
const explicacaoElement = document.getElementById("explicacao");

const nivelElement = document.getElementById("nivel-atual");
const progressoElement = document.getElementById("progresso");
const barraElement = document.getElementById("barra");

const partes = document.querySelectorAll(".parte");
const reiniciarBtn = document.getElementById("reiniciar");


/* =====================================
   VARIÁVEIS DO JOGO
   ===================================== */

let nivelAtual = 0;
let palavraAtual = 0;

let letrasEscolhidas = [];
let erros = 0;

let terminou = false;
let perdeu = false;
let jogoConcluido = false;


/* =====================================
   INICIAR JOGO
   ===================================== */

function iniciarJogo() {

    letrasEscolhidas = [];
    erros = 0;

    terminou = false;
    perdeu = false;
    jogoConcluido = false;

    reiniciarBtn.disabled = false;
    reiniciarBtn.textContent = "✦ Recomeçar jogo";

    const nivel = niveis[nivelAtual];
    const dados = nivel.palavras[palavraAtual];

    // MUDAR COR DO SITE

    document.body.className = nivel.classe;

    // MOSTRAR NÍVEL

    nivelElement.textContent =
        "✦ NÍVEL " + (nivelAtual + 1) + " — " + nivel.nome + " ✦";

    // MOSTRAR PROGRESSO

    const totalPalavras = niveis.reduce(
        (total, nivel) => total + nivel.palavras.length, 0
    );

    const palavraGlobal = niveis
        .slice(0, nivelAtual)
        .reduce((total, nivel) => total + nivel.palavras.length, 0)
        + palavraAtual + 1;

    progressoElement.textContent =
        "Palavra " + palavraGlobal + " de " + totalPalavras;

    barraElement.style.width =
        ((palavraGlobal - 1) / totalPalavras * 100) + "%";

    // MOSTRAR DICA

    dicaElement.textContent = "Dica: " + dados.dica;

    errosElement.textContent = erros;

    mensagemElement.textContent =
        "Escolha uma letra para começar!";

    explicacaoElement.textContent = "";

    partes.forEach(parte => {
        parte.classList.remove("visivel");
    });

    mostrarPalavra();
    criarTeclado();

}


/* =====================================
   MOSTRAR PALAVRA
   ===================================== */

function mostrarPalavra() {

    palavraElement.innerHTML = "";

    const palavra =
        niveis[nivelAtual].palavras[palavraAtual].palavra;

    palavra.split("").forEach(letra => {

        const span = document.createElement("span");

        span.classList.add("letra");

        span.textContent =
            letrasEscolhidas.includes(letra) ? letra : "_";

        palavraElement.appendChild(span);

    });

}


/* =====================================
   CRIAR TECLADO
   ===================================== */

function criarTeclado() {

    tecladoElement.innerHTML = "";

    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    alfabeto.split("").forEach(letra => {

        const botao = document.createElement("button");

        botao.textContent = letra;

        botao.classList.add("letra-btn");

        botao.addEventListener("click", () => {
            verificarLetra(letra, botao);
        });

        tecladoElement.appendChild(botao);

    });

}


/* =====================================
   VERIFICAR LETRA
   ===================================== */

function verificarLetra(letra, botao) {

    if (terminou || letrasEscolhidas.includes(letra)) {
        return;
    }

    letrasEscolhidas.push(letra);

    botao.disabled = true;

    const palavra =
        niveis[nivelAtual].palavras[palavraAtual].palavra;

    if (palavra.includes(letra)) {

        mensagemElement.textContent =
            "✧ Excelente! Você encontrou uma letra!";

        mostrarPalavra();

        verificarVitoria();

    } else {

        erros++;

        errosElement.textContent = erros;

        partes[erros - 1].classList.add("visivel");

        mensagemElement.textContent =
            "Essa letra não está na palavra!";

        verificarDerrota();

    }

}


/* =====================================
   VERIFICAR VITÓRIA
   ===================================== */

function verificarVitoria() {

    const palavra =
        niveis[nivelAtual].palavras[palavraAtual].palavra;

    const venceu = palavra.split("").every(letra =>
        letrasEscolhidas.includes(letra)
    );

    if (venceu) {

        terminou = true;

        desativarTeclado();

        const dados =
            niveis[nivelAtual].palavras[palavraAtual];

        mensagemElement.textContent =
            "✦ PARABÉNS! VOCÊ DESCOBRIU O INSTRUMENTO!";

        explicacaoElement.textContent =
            "Curiosidade cósmica: " + dados.explicacao;

        reiniciarBtn.disabled = true;

        setTimeout(proximaPalavra, 4500);

    }

}


/* =====================================
   PRÓXIMA PALAVRA E NÍVEL
   ===================================== */

function proximaPalavra() {

    palavraAtual++;

    // VERIFICAR SE O NÍVEL TERMINOU

    if (palavraAtual >= niveis[nivelAtual].palavras.length) {

        nivelAtual++;

        palavraAtual = 0;

        // VERIFICAR SE TODOS OS NÍVEIS TERMINARAM

        if (nivelAtual >= niveis.length) {

            jogoConcluido = true;

            document.body.className = "dificil";

            nivelElement.textContent =
                "✦ MESTRE DO COSMOS ✦";

            progressoElement.textContent =
                "Todos os níveis concluídos!";

            barraElement.style.width = "100%";

            mensagemElement.textContent =
                "🌌 PARABÉNS! VOCÊ DOMINOU O UNIVERSO!";

            explicacaoElement.textContent =
                "Você descobriu todos os instrumentos astronômicos e concluiu sua jornada cósmica!";

            palavraElement.innerHTML = "";

            dicaElement.textContent =
                "O universo agora não tem mais segredos para você!";

            reiniciarBtn.disabled = false;

            reiniciarBtn.textContent =
                "✦ Jogar novamente";

            return;

        }

        mensagemElement.textContent =
            "✦ NOVO NÍVEL DESBLOQUEADO! ✦";

        dicaElement.textContent =
            "Prepare-se para descobrir novos mistérios...";

        explicacaoElement.textContent = "";

        setTimeout(iniciarJogo, 2000);

        return;

    }

    iniciarJogo();

}


/* =====================================
   VERIFICAR DERROTA
   ===================================== */

function verificarDerrota() {

    if (erros >= 6) {

        terminou = true;
        perdeu = true;

        const palavra =
            niveis[nivelAtual].palavras[palavraAtual].palavra;

        mostrarPalavra();

        mensagemElement.textContent =
            "O universo venceu desta vez!";

        explicacaoElement.textContent =
            "A palavra era: " + palavra +
            ". Tente novamente para continuar sua jornada!";

        desativarTeclado();

        reiniciarBtn.textContent =
            "✦ Tentar novamente";

    }

}


/* =====================================
   DESATIVAR TECLADO
   ===================================== */

function desativarTeclado() {

    const botoes =
        tecladoElement.querySelectorAll("button");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

}


/* =====================================
   BOTÃO DE REINICIAR
   ===================================== */

reiniciarBtn.addEventListener("click", () => {

    if (perdeu) {

        // REPETE A PALAVRA QUE O JOGADOR ERROU

        iniciarJogo();

    } else {

        // RECOMEÇA TODA A JORNADA

        nivelAtual = 0;
        palavraAtual = 0;

        iniciarJogo();

    }

});


/* =====================================
   COMEÇAR AUTOMATICAMENTE
   ===================================== */

iniciarJogo();
