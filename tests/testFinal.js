
const baseTesteFinal = [

    { texto: "A turma terá uma atividade no laboratório", classe: "legitima" },
    { texto: "O almoço será servido ao meio dia", classe: "legitima" },
    { texto: "A equipe terminou o desenvolvimento do projeto", classe: "legitima" },
    { texto: "Seu livro está disponível na biblioteca", classe: "legitima" },
    { texto: "O transporte escolar chegará mais cedo", classe: "legitima" },
    { texto: "A inscrição no evento foi confirmada", classe: "legitima" },
    { texto: "Não compartilhe seus dados bancários", classe: "legitima" },
    { texto: "O professor publicou o resultado da avaliação", classe: "legitima" },
    { texto: "O pagamento da mensalidade foi confirmado", classe: "legitima" },
    { texto: "A manutenção urgente do laboratório foi concluída", classe: "legitima" },

    { texto: "Indício de coleta indevida de credenciais", classe: "suspeita" },
    { texto: "Solicitação financeira com identidade não confirmada", classe: "suspeita" },
    { texto: "Tentativa de obtenção de códigos bancários", classe: "suspeita" },
    { texto: "Promessa falsa de vantagem econômica", classe: "suspeita" },
    { texto: "Cobrança enganosa acompanhada de intimidação", classe: "suspeita" },
    { texto: "Pedido não autorizado de documentos pessoais", classe: "suspeita" },
    { texto: "Indício de fraude em uma transferência", classe: "suspeita" },
    { texto: "Ameaça artificial de cancelamento de serviço", classe: "suspeita" },
    { texto: "Tentativa de manipulação para obter informações", classe: "suspeita" },
    { texto: "Oferta fraudulenta com cobrança de taxa", classe: "suspeita" }

];

function executarTesteFinal() {

    let vp = 0;
    let vn = 0;
    let fp = 0;
    let fn = 0;

    baseTesteFinal.forEach(function (teste) {

        const analise = analisarMensagem(teste.texto);

        const previsto = analise.pontos >= 30
            ? "suspeita"
            : "legitima";

        if (teste.classe === "suspeita") {

            if (previsto === "suspeita") {
                vp++;
            } else {
                fn++;
            }

        } else {

            if (previsto === "legitima") {
                vn++;
            } else {
                fp++;
            }

        }

    });

    const total = baseTesteFinal.length;
    const acertos = vp + vn;

    const acuracia = acertos / total;

    const precisao = (vp + fp)
        ? vp / (vp + fp) : 0;

    const recall = (vp + fn)
        ? vp / (vp + fn) : 0;

    const f1 = (precisao + recall)
        ? 2 * precisao * recall / (precisao + recall)
        : 0;

    const metricas = [
        { nome: "Acurácia", valor: acuracia },
        { nome: "Precisão", valor: precisao },
        { nome: "Recall", valor: recall },
        { nome: "F1-Score", valor: f1 }
    ];

    let cartoes = "";

    metricas.forEach(function (metrica) {

        const percentual =
            (metrica.valor * 100).toFixed(2);

        cartoes += `
            <div class="metrica-card">

                <p>${metrica.nome}</p>

                <strong>${percentual}%</strong>

                <div class="metrica-fundo">
                    <div class="metrica-barra"
                        style="width: ${percentual}%">
                    </div>
                </div>

            </div>
        `;

    });

    document.getElementById(
        "resultadoTesteFinal"
    ).innerHTML = `

        <div class="validacao-resumo">

            <h3>Resultado dos testes finais</h3>

            <p>
                ${baseTreinamento.length} exemplos de treinamento |
                ${total} novos exemplos de teste
            </p>

        </div>

        <div class="metricas-validacao">
            ${cartoes}
        </div>

        <div class="matriz-painel">

            <h3>Matriz de confusão</h3>

            <div class="matriz-scroll">

                <table class="matriz-tabela">

                    <thead>
                        <tr>
                            <th>Real / Prevista</th>
                            <th>Suspeita</th>
                            <th>Legítima</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr>
                            <th>Suspeita</th>

                            <td class="matriz-correto">
                                <strong>${vp}</strong>
                                <small>Verdadeiros positivos</small>
                            </td>

                            <td class="matriz-erro">
                                <strong>${fn}</strong>
                                <small>Falsos negativos</small>
                            </td>
                        </tr>

                        <tr>
                            <th>Legítima</th>

                            <td class="matriz-erro">
                                <strong>${fp}</strong>
                                <small>Falsos positivos</small>
                            </td>

                            <td class="matriz-correto">
                                <strong>${vn}</strong>
                                <small>Verdadeiros negativos</small>
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

        <div class="validacao-totais">

            <div>
                <p>Total de testes</p>
                <strong>${total}</strong>
            </div>

            <div>
                <p>Acertos</p>
                <strong class="acertos">${acertos}</strong>
            </div>

            <div>
                <p>Erros</p>
                <strong class="erros">${total - acertos}</strong>
            </div>

        </div>

        <p class="validacao-aviso">
            Testes experimentais com exemplos sintéticos
            separados da base de treinamento.
            Os resultados não garantem eficácia contra
            golpes reais.
        </p>

    `;

}
