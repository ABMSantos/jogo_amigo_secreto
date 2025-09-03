// Array que vai armazenar os nomes adicionados
let amigos = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Esse nome já foi adicionado!");
        input.value = "";
        return;
    }

    amigos.push(nome);
    atualizarLista();
    input.value = "";
}

// Atualiza a lista de amigos na tela
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpa a lista antes de atualizar

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Função para sortear os amigos secretos
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos 2 amigos para sortear!");
        return;
    }

    // Cria uma cópia do array para manipular o sorteio
    let sorteio = [...amigos];
    let resultado = [];

    // Faz o sorteio garantindo que ninguém tire a si mesmo
    for (let i = 0; i < amigos.length; i++) {
        let opcoes = sorteio.filter(a => a !== amigos[i]); // não pode sortear a si mesmo
        if (opcoes.length === 0) {
            // Se chegar no último e só sobrar ele mesmo, refaz o sorteio inteiro
            return sortearAmigo();
        }
        const escolhido = opcoes[Math.floor(Math.random() * opcoes.length)];
        resultado.push({ amigo: amigos[i], tirou: escolhido });
        sorteio.splice(sorteio.indexOf(escolhido), 1); // remove o escolhido da lista
    }

    mostrarResultado(resultado);
}

// Mostra o resultado do sorteio na tela
function mostrarResultado(resultado) {
    const ul = document.getElementById("resultado");
    ul.innerHTML = ""; // Limpa resultados anteriores

    resultado.forEach(pair => {
        const li = document.createElement("li");
        li.textContent = `${pair.amigo} → ${pair.tirou}`;
        ul.appendChild(li);
    });
}