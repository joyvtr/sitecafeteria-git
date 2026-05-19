// Coloque este script no final do body, antes do </body>
function carregarEstoque() {
    const container = document.getElementById("estoque-cards");

    let lista = localStorage.getItem("listaDeCodigos");
    if (lista) {
      const codigos = lista.split(",");

      codigos.forEach(codigo => {
        const produtoJSON = localStorage.getItem(codigo);
        if (produtoJSON) {
          const produto = JSON.parse(produtoJSON);

          const card = document.createElement("div");
          card.className = "col mb-5";
          card.innerHTML = `
            <div class="card h-100">
              <div class="card-body p-4">
                <div class="text-center">
                  <h5 class="fw-bolder" >${produto.nome}</h5>
                  R$ ${produto.preco}
                  <br>
                  <button id="botaoCarrinho" onclick="inserirProduto('padaria', '${codigo}')" class="btn btn-primary">Adicionar a Padaria</button>
                  <button id="botaoCarrinho" onclick="inserirProduto('cafeteria', '${codigo}')" class="btn btn-primary">Adicionar a Cafeteria</button>
                  <button id="botaoCarrinho" onclick="inserirProduto('doceria', '${codigo}')" class="btn btn-primary">Adicionar a Doceria</button>
                </div>
              </div>
            </div>
          `;
          container.appendChild(card);
        }
      });
    }
}

// Executa a função quando o script é carregado
carregarEstoque();

// As outras funções permanecem iguais
function inserirProduto(setor, codigo) {
  const url = `${setor}.html?codigo=${codigo}`;
  window.open(url, "_blank");
}

function comprarProduto() {
  window.open("localcompra.html", "_blank");
}

function inserirProdutoPadaria(){
  window.open("padaria.html", "_blank");
}

function inserirProdutoCafeteria(){
  window.open("cafeteria.html", "_blank");
}

function inserirProdutoDoceria(){
  window.open("doceria.html", "_blank");
}