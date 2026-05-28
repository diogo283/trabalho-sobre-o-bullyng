// ==========================================
// 1. CÓDIGO DO SOM (Menu + Botão de Relatos)
// ==========================================

// Cria o objeto de áudio carregando o arquivo 'Som.mpeg'
const somMenu = new Audio('Som.mpeg'); 

// Busca no HTML os 3 links do menu E o botão de relatos, guardando-os numa lista
const linksMenu = document.querySelectorAll(".menu a, .botao-relatos");

// Passa de um em um por todos os itens encontrados nessa lista
linksMenu.forEach(link => {
    
    // Adiciona um "ouvidor" que fica esperando o usuário clicar naquele item
    link.addEventListener("click", () => {
        
        // Zera o tempo do áudio (reinicia) para o som poder tocar em cliques rápidos seguidos
        somMenu.currentTime = 0; 
        
        // Dá o comando de 'play' para o som tocar de fato no navegador
        somMenu.play(); 
    });
});


// ==========================================
// 2. CÓDIGO DO CARROSSEL (Seu código original)
// ==========================================

// Cria uma lista para controlar a imagem atual de cada carrossel [Carrossel_1, Carrossel_2]
let index = [0, 0];

// Função que muda a imagem quando as setas (❮ ou ❯) são clicadas
function trocar(n, c) {
    
    // Seleciona o carrossel específico que foi clicado (0 para o primeiro, 1 para o segundo)
    let carrossel = document.querySelectorAll(".carrossel")[c];
    
    // Pega todas as imagens (slides) que estão dentro desse carrossel específico
    let slides = carrossel.querySelectorAll(".slide");

    // Esconde a imagem que estava aparecendo na tela removendo a classe "ativo"
    slides[index[c]].classList.remove("ativo");

    // Soma ou subtrai o index para saber qual é a próxima imagem da fila
    index[c] += n;

    // Se chegar na última foto e o usuário avançar, volta para a primeira foto (slide 0)
    if (index[c] >= slides.length) index[c] = 0;
    
    // Se estiver na primeira foto e o usuário voltar, vai direto para a última foto
    if (index[c] < 0) index[c] = slides.length - 1;

    // Mostra a nova imagem na tela adicionando a classe "ativo" nela
    slides[index[c]].classList.add("ativo");
}