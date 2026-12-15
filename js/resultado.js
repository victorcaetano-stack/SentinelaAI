
function exibirResultado(analise) {

    const painel = document.getElementById("resultado");

    painel.style.color = analise.cor;

    painel.innerHTML = `
        <div class="resultado-visual">

            <div class="resultado-cabecalho">
                <div>
                    <h2>Resultado da análise</h2>
                    <p>Análise inteligente concluída</p>
                </div>

                <span class="nivel-risco"></span>
            </div>

            <div class="medidor-risco">

                <svg viewBox="0 0 260 155"
                    class="medidor-svg">

                    <path
                        d="M25 130 A105 105 0 0 1 235 130"
                        fill="none"
                        stroke="#26354a"
                        stroke-width="16"
                        stroke-linecap="round">
                    </path>

                    <path
                        class="medidor-progresso"
                        d="M25 130 A105 105 0 0 1 235 130"
                        fill="none"
                        stroke-width="16"
                        stroke-linecap="round"
                        pathLength="100">
                    </path>

                    <text
                        class="medidor-numero"
                        x="130"
                        y="100"
                        text-anchor="middle">
                    </text>

                    <text
                        x="130"
                        y="124"
                        text-anchor="middle"
                        fill="#94a3b8"
                        font-size="13">
                        de 100 pontos
                    </text>

                </svg>

                <p>Pontuação híbrida de risco</p>

            </div>

            <div class="mecanismos">

                <div class="mecanismo">

                    <p>Motor heurístico</p>

                    <strong class="valor-heuristica">
                    </strong>

                    <div class="barra-fundo">
                        <div class="barra barra-heuristica">
                        </div>
                    </div>

                    <small>Regras de segurança</small>

                </div>

                <div class="mecanismo">

                    <p>Inteligência Artificial</p>

                    <strong class="valor-ia"></strong>

                    <div class="barra-fundo">
                        <div class="barra barra-ia">
                        </div>
                    </div>

                    <small>Modelo Naive Bayes</small>

                </div>

            </div>

            <div class="area-sinais">

                <h3>Sinais identificados pelas regras</h3>

                <div class="lista-sinais"></div>

            </div>

            <div class="recomendacoes">

                <h3>Recomendações de segurança</h3>

                <p class="texto-recomendacao"></p>

            </div>

            <p class="aviso-resultado">
                Indicadores experimentais de risco.
                Uma pontuação baixa não garante segurança.
            </p>

        </div>
    `;

    const nivel = painel.querySelector(".nivel-risco");

    nivel.textContent = analise.nivel;
    nivel.style.color = analise.cor;
    nivel.style.borderColor = analise.cor;

    const medidor =
        painel.querySelector(".medidor-progresso");

    medidor.setAttribute("stroke", analise.cor);

    medidor.setAttribute(
        "stroke-dasharray",
        analise.pontos + " 100"
    );

    if (analise.pontos === 0) {
        medidor.style.visibility = "hidden";
    }

    const numero =
        painel.querySelector(".medidor-numero");

    numero.textContent = analise.pontos;
    numero.setAttribute("fill", analise.cor);

    painel.querySelector(".valor-heuristica").textContent =
        analise.heuristica + "/100";

    painel.querySelector(".barra-heuristica").style.width =
        analise.heuristica + "%";

    const valorIA =
        painel.querySelector(".valor-ia");

    const barraIA =
        painel.querySelector(".barra-ia");

    if (analise.ia !== null) {

        valorIA.textContent = analise.ia + "/100";
        barraIA.style.width = analise.ia + "%";

    } else {

        valorIA.textContent = "Inconclusivo";
        barraIA.style.width = "0%";

    }

    const lista =
        painel.querySelector(".lista-sinais");

    if (analise.sinais.length === 0) {

        const item = document.createElement("div");

        item.className = "item-sinal";

        item.textContent =
            "Nenhum padrão heurístico cadastrado foi identificado.";

        lista.appendChild(item);

    } else {

        analise.sinais.forEach(function (sinal) {

            const item = document.createElement("div");

            item.className = "item-sinal";
            item.textContent = sinal;

            lista.appendChild(item);

        });

    }

    let recomendacao;

    if (analise.nivel === "Alto risco") {

        recomendacao =
            "Não interaja com o conteúdo, não acesse links " +
            "e não compartilhe informações pessoais. " +
            "Confirme a mensagem pelos canais oficiais.";

    } else if (analise.nivel === "Médio risco") {

        recomendacao =
            "Tenha cautela. Verifique a identidade do " +
            "remetente e a procedência das informações " +
            "antes de realizar qualquer ação.";

    } else {

        recomendacao =
            "Foram identificados poucos sinais de risco. " +
            "Mesmo assim, confirme a origem da mensagem " +
            "antes de compartilhar informações.";

    }

    painel.querySelector(
        ".texto-recomendacao"
    ).textContent = recomendacao;

    

}
