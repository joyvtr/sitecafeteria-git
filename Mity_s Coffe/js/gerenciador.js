let nome = document.getElementById("nome");
let preco = document.getElementById("preco");
let tabela = document.getElementById("tabela");
let tabela2 = document.getElementById("tabela2");
let codigo;
let vetorP = [];



function inserirProduto() {
  codigo = Date.now();
  tabela.innerHTML += ` <tr>
                    <th scope="col">${codigo}</th>
                    <th scope="col">${nome.value}</th>
                    <th scope="col">$${preco.value}</th>
                    <th><button id="botao" onclick="atualizar(${codigo})" class="btn btn-primary">Atualizar</button></th>
                </tr>`;
  salvarNoLocalStorage();
}
function removerItem() {
  const chave = document.getElementById('chave').value;
  if (localStorage.getItem(chave) != null) {
    localStorage.removeItem(chave);
    document.getElementById('mensagem').textContent = `Item com a chave "${chave}" e nome "${nome.value}"  foi removido.`;
  }
}
function atualizar(codigo) {// como muda

  tabela2.innerHTML += ` <tr>
                    <th scope="col"><span class="input-group-text" id="inputGroup-sizing-default">Nome</span>
                <input id="novoNome" type="text" class="form-control" aria-label="Sizing example input"
                    aria-describedby="inputGroup-sizing-default">
                    </th>

                    <th scope="col"><span class="input-group-text" id="inputGroup-sizing-default">Preço</span>
                <input id="novoPreco" type="number" class="form-control" aria-label="Sizing example input"
                    aria-describedby="inputGroup-sizing-default">
                    </th>

                        <th>
        <button class="btn btn-success" onclick="salvarAtualizacao(${codigo})">Salvar</button>
      </th>

                </tr>`;

}

function salvarAtualizacao(codigo) {
  console.log("Função salvarAtualizacao chamada com código:", codigo);

  const nome = document.getElementById("novoNome").value.trim();
  const preco = document.getElementById("novoPreco").value.trim();

  if (!nome || !preco) {
    document.getElementById("mensagem").textContent = "Preencha todos os campos.";
    return;
  }
  
  localStorage.setItem(codigo, JSON.stringify({ nome, preco }));


    const nomeElemento = document.getElementById(`nome-${codigo}`);
  const precoElemento = document.getElementById(`preco-${codigo}`);

   if (nomeElemento && precoElemento) {
    nomeElemento.textContent = nome;
    precoElemento.textContent = `$${preco}`;
  }

  tabela2.innerHTML = ""; // limpa formulário de edição
  document.getElementById("mensagem").textContent = "Produto atualizado com sucesso!";
}


/*function salvarNoLocalStorage() { //nn funciona??
  localStorage.setItem(codigo, `nome: ${nome.value} preco: ${preco.value}`);
  vetorP[codigo] = [nome.value, preco.value];
  console.log(vetorP);
}*/

function salvarNoLocalStorage(){
  const produto= {
    nome: nome.value,
    preco: preco.value,
    imagem: "IMG/PãoBaguete.png"
  };

  localStorage.setItem(codigo, JSON.stringify(produto));
  let lista = localStorage.getItem("listaDeCodigos");
  lista = lista ? lista.split(",") : [];
  lista.push(codigo);
  localStorage.setItem("listaDeCodigos", lista.join(","));
}
/* Pega o código da URL
const urlParams = new URLSearchParams(window.location.search);
const codigo = urlParams.get('codigo');

if (codigo) {
  const produtoJSON = localStorage.getItem(codigo);
  if (produtoJSON) {
    const produto = JSON.parse(produtoJSON);
    // Aqui você pode mostrar os dados do produto na tela, ou inserir em alguma lista
    console.log("Produto recebido:", produto);
    // Exemplo: mostrar nome e preço
    document.getElementById('nomeProduto').textContent = produto.nome;
    document.getElementById('precoProduto').textContent = produto.preco;
  }
}*/

// let codigo = document.getElementById("codigo").value
//     let nome = document.getElementById("nome").value
//     let preco = document.getElementById("preco").value
//     let tabela = document.getElementById("tabela")
//         // resultado.innerHTML = 'Codigo: ' + codigo + ' Nome: ' + nome + ' Preço: ' + preco
//         let codigo = document;
