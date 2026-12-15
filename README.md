
# Sentinela AI

Inteligência Artificial aplicada à segurança digital.

## Sobre o projeto

O Sentinela AI é uma aplicação web educativa desenvolvida
para auxiliar na identificação de possíveis golpes digitais,
utilizando técnicas de aprendizado de máquina e regras
heurísticas.

O projeto foi desenvolvido no contexto da formação técnica
em Informática do Instituto Federal de Mato Grosso do Sul
(IFMS).

## Objetivo

Auxiliar usuários na identificação de sinais de phishing,
promovendo a conscientização sobre segurança da informação
e prevenção de fraudes digitais.

## Funcionalidades

- Análise de mensagens suspeitas.
- Análise estrutural de URLs.
- Classificação utilizando Naive Bayes.
- Motor de regras heurísticas.
- Classificação híbrida de risco.
- Medidor visual de pontuação.
- Identificação de sinais suspeitos.
- Recomendações de segurança.
- Histórico de análises.
- Dashboard com indicadores.
- Gráficos estatísticos.
- Avaliação técnica do modelo.
- Matriz de confusão.
- Guia educativo interativo.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Expressões regulares (Regex)
- Naive Bayes
- LocalStorage
- Git e GitHub

## Funcionamento da Inteligência Artificial

O sistema utiliza um modelo de aprendizado supervisionado
baseado no algoritmo Naive Bayes para classificar textos.

O resultado do modelo é combinado com a pontuação obtida
por regras heurísticas, produzindo um indicador híbrido
de risco.

## Classificação de risco

- Baixo risco: 0 a 29 pontos.
- Médio risco: 30 a 59 pontos.
- Alto risco: 60 a 100 pontos.

## Estrutura do projeto

    SentinelaAI/
    |-- assets/
    |-- css/
    |   |-- style.css
    |   |-- componentes.css
    |   |-- resultado.css
    |   |-- validacao.css
    |   |-- guia.css
    |-- data/
    |   |-- treinamento.js
    |-- js/
    |   |-- ia.js
    |   |-- historico.js
    |   |-- resultado.js
    |   |-- script.js
    |-- tests/
    |   |-- validacao.js
    |   |-- testeFinal.js
    |-- index.html
    |-- README.md

## Como executar

1. Baixe os arquivos do projeto.
2. Extraia a pasta, caso esteja compactada.
3. Abra o arquivo index.html no navegador.
4. Insira um conteúdo fictício para análise.
5. Visualize os resultados apresentados.

Não é necessário instalar bibliotecas ou configurar
um servidor para executar o projeto.

## Avaliação de desempenho

O sistema possui módulos de avaliação experimental
que calculam as seguintes métricas:

- Acurácia.
- Precisão.
- Recall.
- F1-Score.
- Verdadeiros positivos.
- Verdadeiros negativos.
- Falsos positivos.
- Falsos negativos.

Os conjuntos de teste são sintéticos e separados
da base de treinamento.

## Privacidade

O processamento ocorre localmente no navegador.

O sistema não acessa os endereços analisados e não
envia as mensagens para serviços externos.

O histórico armazena somente a data, a pontuação
e a classificação de cada análise.

## Limitações

O Sentinela AI é um protótipo educativo e experimental.

A pontuação apresentada não representa uma probabilidade
comprovada de fraude.

O sistema não verifica a reputação real dos domínios,
não analisa arquivos maliciosos e não substitui
ferramentas profissionais de segurança.

## Instituição

Instituto Federal de Mato Grosso do Sul - IFMS

Curso Técnico Integrado em Informática

Campus Campo Grande

2026

## Versão

1.0.0
