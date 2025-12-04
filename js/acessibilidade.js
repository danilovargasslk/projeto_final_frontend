const TAMANHO_FONTE_BASE = 16;
let tamanhoAtual = TAMANHO_FONTE_BASE;

document.addEventListener('DOMContentLoaded', () => {

    carregarPreferenciaCor();
    carregarPreferenciaFonte();

    document.getElementById('toggleModoCor').addEventListener('click', toggleModoCor);

    document.getElementById('aumentarFonte').addEventListener('click', () => alterarFonte(1));
    document.getElementById('diminuirFonte').addEventListener('click', () => alterarFonte(-1));
    document.getElementById('resetarFonte').addEventListener('click', () => alterarFonte(0));
});

function toggleModoCor() {
    const body = document.body;
    body.classList.toggle('alto-contraste');
    
    const isAltoContraste = body.classList.contains('alto-contraste');
    localStorage.setItem('contrasteAtivo', isAltoContraste ? 'true' : 'false');
}

function carregarPreferenciaCor() {
    if (localStorage.getItem('contrasteAtivo') === 'true') {
        document.body.classList.add('alto-contraste');
    }
}


function alterarFonte(ajuste) {
    const body = document.body;

    if (ajuste === 0) {
        tamanhoAtual = TAMANHO_FONTE_BASE;
    } else {
        const novoTamanho = tamanhoAtual + ajuste;
        if (novoTamanho >= 12 && novoTamanho <= 24) {
            tamanhoAtual = novoTamanho;
        }
    }

    body.style.fontSize = `${tamanhoAtual}px`;
    
    localStorage.setItem('tamanhoFonte', tamanhoAtual);
}

function carregarPreferenciaFonte() {
    const savedSize = localStorage.getItem('tamanhoFonte');
    if (savedSize) {
        tamanhoAtual = parseInt(savedSize, 10);
        document.body.style.fontSize = `${tamanhoAtual}px`;
    } else {
        document.body.style.fontSize = `${TAMANHO_FONTE_BASE}px`;
    }
}