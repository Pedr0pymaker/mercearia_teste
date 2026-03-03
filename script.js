let carrinho = [];
const frete = 20;

function adicionar(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    let subtotal = 0;

    carrinho.forEach((item, index) => {
        subtotal += item.preco;

        const div = document.createElement("div");
        div.classList.add("item-carrinho");

        div.innerHTML = `
            <span>${item.nome} - R$ ${item.preco.toFixed(2)}</span>
            <button onclick="remover(${index})">❌</button>
        `;

        lista.appendChild(div);
    });

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("total").innerText =
        carrinho.length > 0 ? (subtotal + frete).toFixed(2) : "0.00";
}

function buscarProduto() {
    const texto = document.getElementById("busca").value.toLowerCase();
    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        const nome = produto.querySelector("h3").innerText.toLowerCase();
        produto.style.display = nome.includes(texto) ? "" : "none";
    });
}

function finalizarPedido() {
    const endereco = document.getElementById("endereco").value;
    const pagamento = document.getElementById("pagamento").value;

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    if (!endereco || !pagamento) {
        alert("Preencha endereço e forma de pagamento!");
        return;
    }

    if (pagamento === "Pix") {
        mostrarPix();
    } else {
        alert("Pedido realizado! Pagamento na entrega 🚚");
    }
}
function mostrarPix() {
    document.getElementById("valorPix").innerText =
        document.getElementById("total").innerText;

    document.getElementById("pixModal").style.display = "flex";
}

function confirmarPix() {
    alert("Pagamento confirmado! Pedido enviado 🎉");
    document.getElementById("pixModal").style.display = "none";
    carrinho = [];
    atualizarCarrinho();
}