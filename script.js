const url = "https://crudcrud.com/api/0d1764d358fb47c4a8050ee154313479/clientes";
const listaClientes = document.getElementById("listaClientes");
//criar item na lista
function criarItem(cliente) {
    const item = document.createElement("li");
    item.innerHTML = `${cliente.nome} - ${cliente.email} <button onclick="removerCliente('${cliente._id}')">Remover</button>`;
    listaClientes.appendChild(item);
}
//listar clientes
fetch(url)
.then(resposta => resposta.json())
.then(clientes => {
    clientes.forEach(cliente => {
        criarItem(cliente);
    });
});
//cadastrar novo cliente
document.getElementById("add").addEventListener("click",() => {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    fetch(url,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nome, email})
    })
    .then(resposta => resposta.json())
    .then(cliente => {
        criarItem(cliente);
    })
});
//remover cliente
function removerCliente(id) {
    fetch(`${url}/${id}`,{
        method: "DELETE"
    })
    .then(() => {
        listaClientes.innerHTML = "";
    });
}
const botaoTema = document.getElementById("toggle");
botaoTema.addEventListener("click", () => {
    const temaAtual = localStorage.getItem("Tema");
    const novoTema = temaAtual === "dark" ? "light" : "dark";
    document.body.classList.toggle(novoTema);
    localStorage.setItem("tema", novoTema);
    botaoTema.textContent = novoTema === "dark" ? "☀︎" : "☾";
})
document.addEventListener('DOMContentLoaded', () => {
    const temaSalvo = localStorage.getItem("tema");
    if(temaSalvo === "dark") {
        document.body.classList.add("dark");
        botaoTema.textContent = "☀︎";
    }else{
        botaoTema.textContent = "☾";
    }
})