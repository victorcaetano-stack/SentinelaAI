
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const resultado = document.getElementById("resultado");
const btnAnalisar = document.getElementById("btnAnalisar");
const btnLimpar = document.getElementById("btnLimpar");

const regras = [
    {
        padrao: /\b(urgente|urgencia|imediatamente|prazo final)\b/i,
        pontos: 25,
        descricao: "Possível pressão psicológica ou urgência artificial."
    },
    {
        padrao: /\b(senha|cpf|dados bancarios|codigo de acesso)\b/i,
        pontos: 40,
        descricao: "Menção a informações pessoais ou sensíveis."
    },
    {
        padrao: /\b(premio|sorteio|recompensa|brinde)\b/i,
        pontos: 20,
        descricao: "Promessa de prêmio ou benefício."
    },
    {
        padrao: /\b(bloqueio|bloqueada|suspensao|cancelamento)\b/i,
        pontos: 25,
        descricao: "Possível ameaça de bloqueio ou suspensão."
    },
    {
        padrao: /\b(pix|transferencia|deposito|pagamento)\b/i,
        pontos: 20,
        descricao: "Menção a uma operação financeira."
    }
];

function analisarURL(texto) {

    let pontos = 0;
    let sinais = [];

    const links = texto.match(/https?:\/\/[^\s<>]+/gi) || [];

    links.forEach(function (link) {

        try {

            const url = new URL(link);

            if (url.protocol === "http:") {
                pontos += 30;
                sinais.push("URL sem conexão HTTPS.");
            }

            if (url.username || url.password) {
                pontos += 30;
                sinais.push("Estrutura incomum de endereço.");
            }

            if (url.hostname.length > 60) {
                pontos += 15;
                sinais.push("Nome de domínio muito extenso.");
            }

        } catch (erro) {

            pontos += 20;
            sinais.push("Endereço com formato inválido.");

        }

    });

    return {
        pontos: pontos,
        sinais: sinais
    };

}

function analisarMensagem(texto) {

    let pontos = 0;
    let sinais = [];

    const textoNormalizado = texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    regras.forEach(function (regra) {

        if (regra.padrao.test(textoNormalizado)) {

            pontos += regra.pontos;
            sinais.push(regra.descricao);

        }

    });

    const analiseURL = analisarURL(texto);

    pontos += analiseURL.pontos;
    sinais = sinais.concat(analiseURL.sinais);

    pontos = Math.min(pontos, 100);

    const pontosHeuristicos = pontos;
    const pontosIA = classificarIA(texto);

    if (pontosIA !== null) {

        const pontuacaoHibrida = Math.round(
            pontosHeuristicos * 0.3 +
            pontosIA * 0.7
        );

        pontos = Math.max(
            pontosHeuristicos,
            pontuacaoHibrida
        );

    }

    let nivel;
    let cor;

    if (pontos >= 60) {

        nivel = "Alto risco";
        cor = "#f87171";

    } else if (pontos >= 30) {

        nivel = "Médio risco";
        cor = "#fbbf24";

    } else {

        nivel = "Baixo risco";
        cor = "#4ade80";

    }

    return {
        pontos: pontos,
        nivel: nivel,
        cor: cor,
        sinais: sinais,
        heuristica: pontosHeuristicos,
        ia: pontosIA
    };

}

mensagem.addEventListener("input", function () {

    contador.textContent =
        mensagem.value.length + " / 5000 caracteres";

    resultado.textContent = "";

});

btnLimpar.addEventListener("click", function () {

    mensagem.value = "";
    contador.textContent = "0 / 5000 caracteres";
    resultado.textContent = "";
    mensagem.focus();

});

btnAnalisar.addEventListener("click", function () {

    const texto = mensagem.value.trim();

    if (texto === "") {

        resultado.style.color = "#fbbf24";
        resultado.textContent = "Insira um conteúdo para análise.";
        return;

    }

    const analise = analisarMensagem(texto);

    let saida = "RESULTADO DA ANÁLISE\n\n";

    saida += "Classificação: " + analise.nivel + "\n";
    saida += "Pontuação final: " + analise.pontos + "/100\n\n";

    saida += "MECANISMOS DE CLASSIFICAÇÃO\n\n";

    saida += "Análise heurística: " +
        analise.heuristica + "/100\n";

    if (analise.ia !== null) {

        saida += "Inteligência Artificial: " +
            analise.ia + "/100\n";

    } else {

        saida += "Inteligência Artificial: " +
            "dados insuficientes para classificação\n";

    }

    saida += "Modelo: Naive Bayes\n";
    saida += "Método: Classificação híbrida\n";
    saida += "Índices experimentais de risco.\n\n";

    saida += "Sinais identificados:\n";

    if (analise.sinais.length === 0) {

        saida += "Nenhum dos padrões cadastrados foi encontrado.\n";

    } else {

        analise.sinais.forEach(function (sinal) {

            saida += "• " + sinal + "\n";

        });

    }

    saida += "\nOrientação de segurança:\n";
    saida += "Confirme a procedência do conteúdo pelos canais oficiais.";
    saida += "\nUma pontuação baixa não garante segurança.";

    resultado.style.color = analise.cor;
   if (typeof exibirResultado === "function") {
    exibirResultado(analise);
  } else {
    resultado.textContent = saida;
    }   

    registrarAnalise(analise);

});

const links = document.querySelectorAll(".menu a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        links.forEach(function (item) {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");

    });

});
