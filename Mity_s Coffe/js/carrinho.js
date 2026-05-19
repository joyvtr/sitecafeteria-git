
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionarAoCarrinho(nome, preco, imagem) {
    // Recupera os itens já existentes
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Adiciona novo produto
    carrinho.push({
        nome: nome,
        preco: preco,
        imagem: imagem
    });

    // Salva novamente no localStorage
    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    alert(nome + ' foi adicionado ao carrinho!');
}


function exibirCarrinho() {
    const tbody = document.getElementById('tabela-carrinho');
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    console.log("Exibindo carrinho:", carrinhoData);
    
    if (carrinhoData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-white">Seu carrinho está vazio</td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = carrinhoData.map(item => `
        <tr class="text-white">
            <td>${item.id}</td>
            <td>
                <img src="${item.imagem}" alt="${item.nome}" width="50" height="50" class="rounded me-2">
                ${item.nome}
            </td>
            <td>Produto de padaria</td>
            <td>R$ ${item.preco.toFixed(2)}</td>
            <td>
                <div class="d-flex align-items-center justify-content-center">
                    <button class="btn btn-sm btn-outline-light me-2" 
                            onclick="atualizarQuantidade(${item.id}, ${item.quantidade - 1})">-</button>
                    <span class="mx-2">${item.quantidade}</span>
                    <button class="btn btn-sm btn-outline-light ms-2" 
                            onclick="atualizarQuantidade(${item.id}, ${item.quantidade + 1})">+</button>
                </div>
            </td>
            <td>R$ ${(item.preco * item.quantidade).toFixed(2)}</td>
            <td>
                <button class="btn btn-danger btn-sm" 
                        onclick="removerDoCarrinho(${item.id})">Remover</button>
            </td>
        </tr>
    `).join('');
    
    const total = carrinhoData.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    tbody.innerHTML += `
        <tr class="text-white fw-bold">
            <td colspan="5" class="text-end">Total:</td>
            <td>R$ ${total.toFixed(2)}</td>
            <td>
                <button class="btn btn-success" onclick="finalizarCompra()">Finalizar Compra</button>
            </td>
        </tr>
    `;
}


function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    exibirCarrinho();
    atualizarContadorCarrinho();
}


function atualizarQuantidade(id, novaQuantidade) {
    if (novaQuantidade <= 0) {
        removerDoCarrinho(id);
        return;
    }
    
    const item = carrinho.find(item => item.id === id);
    if (item) {
        item.quantidade = novaQuantidade;
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        exibirCarrinho();
        atualizarContadorCarrinho();
    }
}


function finalizarCompra() {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];

    if (carrinhoData.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    // Redireciona para a página de pagamento
    window.location.href = "pagamento.html";
}


function limparCarrinho() {
    if (confirm('Tem certeza que deseja limpar todo o carrinho?')) {
        localStorage.removeItem('carrinho');
        carrinho = [];
        exibirCarrinho();
        atualizarContadorCarrinho();
    }
}


function atualizarContadorCarrinho() {
    const carrinhoData = JSON.parse(localStorage.getItem('carrinho')) || [];
    const totalItens = carrinhoData.reduce((sum, item) => sum + item.quantidade, 0);
    
    const contadorElement = document.getElementById('contador-carrinho');
    if (contadorElement) {
        contadorElement.textContent = totalItens;
    }
}


document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM carregado - Carrinho.js");
    

    carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    if (document.getElementById('tabela-carrinho')) {
        console.log("Inicializando tabela do carrinho");
        exibirCarrinho();
    }
    
    atualizarContadorCarrinho();
});