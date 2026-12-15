
const baseTestes = [

    { texto: "O laboratório estará aberto pela manhã", classe: "legitima" },
    { texto: "A professora corrigiu as atividades", classe: "legitima" },
    { texto: "Vamos fazer o trabalho em grupo", classe: "legitima" },
    { texto: "O intervalo começa às dez horas", classe: "legitima" },
    { texto: "Confira o horário da próxima aula", classe: "legitima" },
    { texto: "Nunca informe seu código de acesso", classe: "legitima" },
    { texto: "Aviso urgente sobre o calendário escolar", classe: "legitima" },
    { texto: "O comprovante de pagamento está disponível", classe: "legitima" },

    { texto: "Pedido indevido de senha bancária", classe: "suspeita" },
    { texto: "Falsa promessa de recompensa", classe: "suspeita" },
    { texto: "Solicitação suspeita de transferência financeira", classe: "suspeita" },
    { texto: "Cobrança fraudulenta com ameaça de bloqueio", classe: "suspeita" },
    { texto: "Pedido enganoso de informações pessoais", classe: "suspeita" },
    { texto: "Sorteio fraudulento com pagamento antecipado", classe: "suspeita" },
    { texto: "Solicitação suspeita de código confidencial", classe: "suspeita" },
    { texto: "Falso benefício condicionado a depósito", classe: "suspeita" }

];

function executarValidacao() {

    let vp = 0;
    let vn = 0;
    let fp = 0;
    let fn = 0;

    baseTestes.forEach(function (teste) {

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

    const total = baseTestes.length;
    const acertos = vp + vn;
    const erros = fp + fn;

    const acuracia = acertos / total;

    const precisao = (vp + fp)
        ? vp / (vp + fp) : 0;

    const recall = (vp + fn)
        ? vp / (vp + fn) : 0;

    const f1 = (precisao + recall)
        ? 2 * precisao * recall / (precisao + recall)
        : 0;

    function percentual(valor) {

        return (valor * 100).toFixed(2);

    }

    const painel =
        document.getElementById("resultadoValidacao");

    painel.innerHTML = `

        <div class="validacao-resumo">

            <h3>Resultado da avaliação</h3>

            <p>
                Modelo Naive Bayes e classificação híbrida
            </p>

            <p>
                ${baseTreinamento.length} exemplos de treinamento |
                ${total} exemplos de teste
            </p>

        </div>

        <div class="metricas-validacao">

            <div class="metrica-card">

                <p>Acurácia</p>

                <strong>${percentual(acuracia)}%</strong>

                <div class="metrica-fundo">
                    <div class="metrica-barra"
                        style="width: ${acuracia * 100}%">
                    </div>
                </div>

                <small>Total de classificações corretas</small>

            </div>

            <div class="metrica-card">

                <p>Precisão</p>

                <strong>${percentual(precisao)}%</strong>

                <div class="metrica-fundo">
                    <div class="metrica-barra"
                        style="width: ${precisao * 100}%">
                    </div>
                </div>

                <small>Confiabilidade das sinalizações</small>

            </div>

            <div class="metrica-card">

                <p>Recall</p>

                <strong>${percentual(recall)}%</strong>

                <div class="metrica-fundo">
                    <div class="metrica-barra"
                        style="width: ${recall * 100}%">
                    </div>
                </div>

                <small>Identificação de exemplos suspeitos</small>

            </div>

            <div class="metrica-card">

                <p>F1-Score</p>

                <strong>${percentual(f1)}%</strong>

                <div class="metrica-fundo">
                    <div class="metrica-barra"
                        style="width: ${f1 * 100}%">
                    </div>
                </div>

                <small>Equilíbrio entre precisão e recall</small>

            </div>

        </div>

        <div class="matriz-painel">

            <h3>Matriz de confusão</h3>

            <p>
                Comparação entre a classificação esperada
                e a classificação realizada pelo sistema.
            </p>

            <div class="matriz-scroll">

                <table class="matriz-tabela">

                    <thead>

                        <tr>
                            <th>Classe real / prevista</th>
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
                <strong class="erros">${erros}</strong>
            </div>

        </div>

        <div class="validacao-aviso">

            Avaliação experimental com dados sintéticos.
            Os resultados não comprovam a eficácia do
            sistema contra golpes reais.

        </div>

    `;

}
