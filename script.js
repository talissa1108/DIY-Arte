// Lista de produtos em JSON
var produtos = [
    {
        "id": 1,
        "nome": "Tintas Acrílicas",
        "descricao": "Conjunto com 12 cores para pintura artística.",
        "preco": "R$ 45,00",
        "imagem": "<img src='img/tintas.jpg' width='200px'>",
        "link": "https://www.tilibraexpress.com.br/artistico-profissional/tinta"
    },
    {
        "id": 2,
        "nome": "Pincéis Variados",
        "descricao": "Kit com 10 pincéis de diferentes tamanhos e formatos.",
        "preco": "R$ 35,00",
        "imagem": "<img src='img/pinceis.png' width='200px'>",
        "link": "https://www.tilibraexpress.com.br/escolar/pincel"
    },
    {
        "id": 3,
        "nome": "Tela para Pintura",
        "descricao": "Tela de algodão 40x50cm montada em chassi de madeira.",
        "preco": "R$ 28,00",
        "imagem": "<img src='img/tela.png' width='200px'>",
        "link": "https://www.tilibraexpress.com.br/?srsltid=AfmBOor2FydccEnu2yqwXpzuKLbRs67iWlz0utPDhvG619GqNRMSMFV4"
    },
    {
        "id": 4,
        "nome": "Massinha de Modelar",
        "descricao": "Kit com 6 cores atóxicas para trabalhos manuais.",
        "preco": "R$ 20,00",
        "imagem": "<img src='img/bisqui.PNG' width='200px'>",
        "link": "https://www.tilibraexpress.com.br/escolar/massa-de-modelar"
    },
    {
        "id": 5,
        "nome": "Kit de Colagem",
        "descricao": "Inclui tesouras com recortes diversos.",
        "preco": "R$ 30,00",
        "imagem": "<img src='img/tesoura.jpg' width='200px'>",
        "link": "https://www.tilibraexpress.com.br/escolar/tesoura-e-estilete"
    }
];

// Função para exibir produto
function mostrarProduto(index){
    var produto = produtos[index];
    document.getElementById('imagem').innerHTML = produto.imagem;
    document.getElementById('nome').innerHTML = `<h2>${produto.nome}</h2>`;
    document.getElementById('descricao').innerHTML = `<p>${produto.descricao}</p>`;
    document.getElementById('preco').innerHTML = `<strong>${produto.preco}</strong>`;
    document.getElementById('link').innerHTML = `<a href="${produto.link}" target="_blank">Ver mais</a>`;
}

console.log(produtos);
 