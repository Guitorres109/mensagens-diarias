const left = document.querySelector('.papel-left');
const right = document.querySelector('.papel-right');
const coracao = document.querySelector('.coracao');
const container = document.querySelector('.papel-container');
const texto = document.querySelector('.conteudo');

let mensagens = [];
let aberto = false;

// 🔥 Carregar JSON
async function carregarMensagens() {
    const res = await fetch('mensagens.json');
    const data = await res.json();
    mensagens = data.mensagens; // array de objetos {id, texto}
}

function abrirFecharBilhete() {
    if(!aberto){
        left.style.transform = 'rotateY(-120deg)';
        right.style.transform = 'rotateY(120deg)';
        coracao.style.transform = 'translate(-50%, -50%) scale(1)';

        // exibe mensagem do dia
        texto.innerText = getMensagemDoDia(mensagens).texto;

        criarParticulas();
    } else {
        left.style.transform = 'rotateY(0deg)';
        right.style.transform = 'rotateY(0deg)';
        coracao.style.transform = 'translate(-50%, -50%) scale(0)';
    }

    aberto = !aberto;
}

function abrirBilhete(){
    if(aberto === false){
        left.style.transform = 'rotateY(-120deg)';
        right.style.transform = 'rotateY(120deg)';
        coracao.style.transform = 'translate(-50%, -50%) scale(1)';

        // exibe mensagem do dia
        texto.innerText = getMensagemDoDia(mensagens).texto;
        criarParticulas();
    }
}

container.addEventListener('click', abrirFecharBilhete);
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        setTimeout(() => {
            abrirFecharBilhete();    
        }, 50);
    }
});

function criarParticulas(){
    for(let i=0; i<12; i++){
        const p = document.createElement('div');
        p.className = 'particula';
        p.innerText = '❤️';
        p.style.left = `${Math.random()*80 + 10}%`;
        p.style.top = `${Math.random()*60 + 20}%`;
        p.style.fontSize = `${Math.random()*10 + 10}px`;

        container.appendChild(p);

        setTimeout(()=> container.removeChild(p), 3000);
    }
}

// Função que pega uma mensagem por dia sem repetir
function getMensagemDoDia(listaMensagens) {
    if (!listaMensagens || listaMensagens.length === 0) {
        return { texto: "Carregando amor... 💖" };
    }

    const hoje = new Date().toDateString();

    const dadosSalvos = JSON.parse(localStorage.getItem("mensagens_amor")) || {
        usadas: [],
        ultimaData: null,
        mensagemHoje: null
    };

    if (dadosSalvos.ultimaData === hoje) {
        return dadosSalvos.mensagemHoje;
    }

    let usadas = dadosSalvos.usadas;

    if (usadas.length === listaMensagens.length) {
        usadas = [];
        console.log(usadas)
    }

    const disponiveis = listaMensagens.filter((_, i) => !usadas.includes(i));

    const indexAleatorio = Math.floor(Math.random() * disponiveis.length);
    const mensagemEscolhida = disponiveis[indexAleatorio];

    const indiceReal = listaMensagens.indexOf(mensagemEscolhida);
    usadas.push(indiceReal);

    const novosDados = {
        usadas: usadas,
        ultimaData: hoje,
        mensagemHoje: mensagemEscolhida
    };

    localStorage.setItem("mensagens_amor", JSON.stringify(novosDados));

    return mensagemEscolhida;
}

// Inicializar carregamento
carregarMensagens();
abrirBilhete()