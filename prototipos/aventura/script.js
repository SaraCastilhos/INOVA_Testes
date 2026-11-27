let capitulo = 0;

let pontos = {
    exatas: 0,
    humanas: 0,
    artes: 0,
    tecnologia: 0
};

const historia = [
    {
        texto: "Hoje é o dia da Feira de Profissões do INOVA. Como você começa?",
        escolhas: [
            { txt: "Organizar um plano do dia", area: "exatas" },
            { txt: "Ir onde tiver mais gente", area: "humanas" },
            { txt: "Seguir os estandes mais chamativos", area: "artes" },
            { txt: "Procurar oficinas práticas", area: "tecnologia" }
        ]
    },
    {
        texto: "Um grupo está perdido procurando o auditório. O que você faz?",
        escolhas: [
            { txt: "Ver o mapa e calcular a rota", area: "exatas" },
            { txt: "Guiá-los com calma", area: "humanas" },
            { txt: "Desenhar o caminho rapidamente", area: "artes" },
            { txt: "Usar o app do evento", area: "tecnologia" }
        ]
    },
    {
        texto: "Na oficina, você precisa resolver um problema real de uma empresa.",
        escolhas: [
            { txt: "Analisar dados e cálculos", area: "exatas" },
            { txt: "Explicar sua solução para o grupo", area: "humanas" },
            { txt: "Criar um cartaz visual", area: "artes" },
            { txt: "Montar um fluxograma", area: "tecnologia" }
        ]
    },
    {
        texto: "Durante o intervalo, alguém pede ajuda com um texto complicado.",
        escolhas: [
            { txt: "Explicar passo a passo", area: "humanas" },
            { txt: "Organizar em tópicos lógicos", area: "exatas" },
            { txt: "Criar um mapa mental visual", area: "artes" },
            { txt: "Pesquisar informações extras", area: "tecnologia" }
        ]
    },
    {
        texto: "Último desafio do dia! Qual porta você escolhe?",
        escolhas: [
            { txt: "Quebra-cabeça lógico", area: "exatas" },
            { txt: "Gravar um vídeo de conclusão", area: "humanas" },
            { txt: "Criar um símbolo visual do futuro", area: "artes" },
            { txt: "Montar um protótipo digital", area: "tecnologia" }
        ]
    }
];

function carregarCapitulo() {
    if (capitulo >= historia.length) {
        mostrarResultado();
        return;
    }

    document.getElementById("story-box").innerText = historia[capitulo].texto;

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    historia[capitulo].escolhas.forEach(op => {
        let btn = document.createElement("button");
        btn.innerText = op.txt;
        btn.className = "choice-btn";
        btn.onclick = () => escolher(op.area);
        choicesDiv.appendChild(btn);
    });
}

function escolher(area) {
    pontos[area]++;
    capitulo++;
    carregarCapitulo();
}

function mostrarResultado() {
    let maior = Object.keys(pontos).reduce((a, b) => pontos[a] > pontos[b] ? a : b);

    let perfil = {
        exatas: "Perfil Analítico",
        humanas: "Perfil Comunicador",
        artes: "Perfil Criativo",
        tecnologia: "Perfil Prático-Inovador"
    };

    document.getElementById("story-box").innerHTML =
        `<h2>Seu Resultado:</h2>
         <p><strong>${perfil[maior]}</strong></p>
         <p>Com base nas suas escolhas, seu perfil predominante é ligado à área de <strong>${maior}</strong>.</p>`;

    document.getElementById("choices").innerHTML = "";
}

carregarCapitulo();
