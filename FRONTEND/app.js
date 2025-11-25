// main.js

// 1. Seleciona os elementos
const tabBtns = document.querySelectorAll('.tab-btn');
const boxVolta = document.getElementById('box-volta');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // A. Lógica visual dos botões (troca o active)
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // B. Lógica de Esconder/Mostrar o Calendário
        // Pegamos o "tipo" do botão clicado (completo ou unico)
        const tipoViagem = btn.dataset.tipo;

        if (tipoViagem === 'unico') {
            // Se for "Somente Ida", esconde a caixa de volta
            boxVolta.style.display = 'none';
        } else if (tipoViagem === 'completo') {
            // Se for "Ida e Volta", mostra a caixa novamente (display flex)
            boxVolta.style.display = 'flex';
        }
        // Se clicar em Multidestinos, decidimos se mantemos ou não (aqui mantivemos a lógica do 'completo' ou nada acontece)
    });
});

const pacotes = [
    {
        imagem: '/IMAGENS/DesertoAtacama.jpg', // Certifique-se de ter essa imagem
        titulo: 'Deserto do Atacama',
        precoAntigo: 'R$1.797,00',
        precoNovo: 'R$1.399,99'
    },
    {
        imagem: '/IMAGENS/peru.jpg', // Você pode baixar uma foto de Paris depois
        titulo: 'Paris, França',
        precoAntigo: 'R$5.200,00',
        precoNovo: 'R$4.199,00'
    },
    {
        imagem: '/IMAGENS/Colombia.jpg',
        titulo: 'Cancún, México',
        precoAntigo: 'R$3.500,00',
        precoNovo: 'R$2.899,00'
    }
];

let indiceAtual = 0; // Começa no primeiro pacote (Atacama)

// 2. Selecionando os elementos do HTML que vamos trocar
const imgPacote = document.getElementById('img-pacote');
const tituloPacote = document.getElementById('titulo-pacote'); // Atenção aqui: o HTML tem ícone dentro
const precoAntigo = document.getElementById('preco-antigo');
const precoNovo = document.getElementById('preco-novo');
const btnProximo = document.getElementById('btn-proximo');

// 3. Função para atualizar a tela
function atualizarPacote() {
    const pacote = pacotes[indiceAtual];
    
    // Troca a imagem
    imgPacote.src = pacote.imagem;
    
    // Troca o texto (Mantendo o ícone do avião)
    tituloPacote.innerHTML = `${pacote.titulo} <span class="material-symbols-outlined">flight</span>`;
    
    // Troca os preços
    precoAntigo.innerText = `De: ${pacote.precoAntigo}`;
    precoNovo.innerText = pacote.precoNovo;
}

// 4. Evento do Clique
btnProximo.addEventListener('click', () => {
    indiceAtual++; // Aumenta o índice
    
    // Se chegou no fim da lista, volta para o zero
    if (indiceAtual >= pacotes.length) {
        indiceAtual = 0;
    }
    
    atualizarPacote();
});