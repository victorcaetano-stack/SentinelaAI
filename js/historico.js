
let historico = [];

try {
    historico = JSON.parse(
        localStorage.getItem("sentinelaHistorico")
    ) || [];

    if (!Array.isArray(historico)) {
        historico = [];
    }
} catch (erro) {
    historico = [];
}

function salvarHistorico() {

    try {
        localStorage.setItem(
            "sentinelaHistorico",
            JSON.stringify(historico)
        );
    } catch (erro) {
        console.warn("Armazenamento local indisponível.");
    }

}

function registrarAnalise(analise) {

    const registro = {
        data: new Date().toLocaleString("pt-BR"),
        pontos: analise.pontos,
        nivel: analise.nivel
    };

    historico.unshift(registro);

    salvarHistorico();
    atualizarDashboard();
    exibirHistorico();

}

function atualizarDashboard() {

    let alto = 0;
    let medio = 0;
    let baixo = 0;

    historico.forEach(function (item) {

        if (item.nivel === "Alto risco") {
            alto++;
        } else if (item.nivel === "Médio risco") {
            medio++;
        } else if (item.nivel === "Baixo risco") {
            baixo++;
        }

    });

    document.getElementById("total").textContent =
        historico.length;

    document.getElementById("alto").textContent = alto;

    document.getElementById("medio").textContent = medio;

    document.getElementById("baixo").textContent = baixo;

    atualizarGraficos(alto, medio, baixo);

}

function exibirHistorico() {

    const lista = document.getElementById("listaHistorico");

    lista.textContent = "";

    if (historico.length === 0) {

        lista.textContent = "Nenhuma análise realizada.";
        return;

    }

    historico.forEach(function (item) {

        const registro = document.createElement("div");
        registro.className = "registro-historico";

        const informacoes = document.createElement("div");

        const titulo = document.createElement("h3");
        titulo.textContent = item.nivel;

        const data = document.createElement("p");
        data.textContent = item.data;

        informacoes.appendChild(titulo);
        informacoes.appendChild(data);

        const pontos = document.createElement("strong");

        pontos.textContent = item.pontos + "/100";

        if (item.nivel === "Alto risco") {
            pontos.style.color = "#f87171";
        } else if (item.nivel === "Médio risco") {
            pontos.style.color = "#fbbf24";
        } else {
            pontos.style.color = "#4ade80";
        }

        registro.appendChild(informacoes);
        registro.appendChild(pontos);

        lista.appendChild(registro);

    });

}

function limparHistorico() {

    if (confirm("Deseja apagar todo o histórico de análises?")) {

        historico = [];

        salvarHistorico();
        atualizarDashboard();
        exibirHistorico();

    }

}

function atualizarGraficos(alto, medio, baixo) {

    const total = alto + medio + baixo;

    const pAlto = total ? alto / total * 100 : 0;
    const pMedio = total ? medio / total * 100 : 0;
    const pBaixo = total ? baixo / total * 100 : 0;

    document.getElementById("totalGrafico").textContent =
        total;

    document.getElementById("percentualAlto").textContent =
        pAlto.toFixed(1) + "%";

    document.getElementById("percentualMedio").textContent =
        pMedio.toFixed(1) + "%";

    document.getElementById("percentualBaixo").textContent =
        pBaixo.toFixed(1) + "%";

    document.getElementById("barraAlto").style.width =
        pAlto + "%";

    document.getElementById("barraMedio").style.width =
        pMedio + "%";

    document.getElementById("barraBaixo").style.width =
        pBaixo + "%";

    const grafico =
        document.getElementById("graficoCircular");

    if (total === 0) {

        grafico.style.background = "#334155";

    } else {

        grafico.style.background = `conic-gradient(
            #f87171 0% ${pAlto}%,
            #fbbf24 ${pAlto}% ${pAlto + pMedio}%,
            #4ade80 ${pAlto + pMedio}% 100%
        )`;

    }

}

atualizarDashboard();
exibirHistorico();
