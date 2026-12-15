
function prepararTexto(texto) {

    return texto
        .replace(/https?:\/\/[^\s<>]+/gi, " ")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .match(/[a-z]{3,}/g) || [];

}

function treinarIA(base) {

    const modelo = {
        legitima: {
            documentos: 0,
            totalPalavras: 0,
            palavras: new Map()
        },

        suspeita: {
            documentos: 0,
            totalPalavras: 0,
            palavras: new Map()
        },

        vocabulario: new Set()
    };

    base.forEach(function (exemplo) {

        const palavras = prepararTexto(exemplo.texto);
        const categoria = modelo[exemplo.classe];

        categoria.documentos++;

        palavras.forEach(function (palavra) {

            const quantidade =
                categoria.palavras.get(palavra) || 0;

            categoria.palavras.set(
                palavra,
                quantidade + 1
            );

            categoria.totalPalavras++;

            modelo.vocabulario.add(palavra);

        });

    });

    return modelo;

}

const modeloIA = treinarIA(baseTreinamento);

function classificarIA(texto) {

    const palavras = prepararTexto(texto).filter(
        palavra => modeloIA.vocabulario.has(palavra)
    );

    if (new Set(palavras).size < 2) {
        return null;
    }

    const tamanhoVocabulario =
        modeloIA.vocabulario.size;

    const totalDocumentos =
        modeloIA.legitima.documentos +
        modeloIA.suspeita.documentos;

    function calcular(classe) {

        const categoria = modeloIA[classe];

        let valor = Math.log(
            categoria.documentos / totalDocumentos
        );

        palavras.forEach(function (palavra) {

            const quantidade =
                categoria.palavras.get(palavra) || 0;

            const probabilidade =
                (quantidade + 1) /
                (categoria.totalPalavras +
                 tamanhoVocabulario);

            valor += Math.log(probabilidade);

        });

        return valor;

    }

    const legitima = calcular("legitima");
    const suspeita = calcular("suspeita");

    const indice =
        1 / (1 + Math.exp(legitima - suspeita));

    return Math.round(indice * 100);

}
