document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cadastroForm');
    
    form.addEventListener('submit', cadastrarUsuario);
    document.getElementById('limparBtn').addEventListener('click', limparCampos); // 0.5 pts
    document.getElementById('excluirTodosBtn').addEventListener('click', excluirTodos); // 1.0 pts
    document.getElementById('pesquisarBtn').addEventListener('click', pesquisarItens); // 2.0 pts
    document.getElementById('limparPesquisaBtn').addEventListener('click', () => { 
        document.getElementById('pesquisaInput').value = '';
        renderizarLista();
    });

    renderizarLista();
});

function cadastrarUsuario(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!nome || !email) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const dataAtual = new Date().toLocaleString('pt-BR');
    const novoUsuario = { nome, email, data: dataAtual };

    let usuarios = JSON.parse(localStorage.getItem('usuariosCadastrados')) || [];

    usuarios.push(novoUsuario);

    localStorage.setItem('usuariosCadastrados', JSON.stringify(usuarios));

    renderizarLista();
    limparCampos();
}

function renderizarLista(usuariosFiltrados = null) {
    const listaUL = document.getElementById('listaUsuarios');
    listaUL.innerHTML = ''; 

    const usuarios = usuariosFiltrados !== null 
        ? usuariosFiltrados 
        : JSON.parse(localStorage.getItem('usuariosCadastrados')) || [];

    if (usuarios.length === 0 && usuariosFiltrados === null) {
        listaUL.innerHTML = '<p>Nenhum usuário cadastrado.</p>';
        return;
    } else if (usuarios.length === 0 && usuariosFiltrados !== null) {
        listaUL.innerHTML = '<p>Nenhum usuário encontrado com o termo de pesquisa.</p>';
        return;
    }

    usuarios.forEach((usuario, index) => {
        const li = document.createElement('li');
        li.style.borderBottom = '1px solid #ccc';
        li.style.padding = '10px 0';
        li.innerHTML = `
            <strong>Nome:</strong> ${usuario.nome}, 
            <strong>E-mail:</strong> ${usuario.email}, 
            <strong>Data:</strong> ${usuario.data}
            <button onclick="excluirItem(${index})" style="background-color: #dc3545; margin-left: 15px; width: auto; padding: 5px 10px;">Excluir</button>
        `;
        listaUL.appendChild(li);
    });
}

function excluirItem(index) {
    let usuarios = JSON.parse(localStorage.getItem('usuariosCadastrados')) || [];

    usuarios.splice(index, 1);

    localStorage.setItem('usuariosCadastrados', JSON.stringify(usuarios));

    renderizarLista();
}

function excluirTodos() {
    if (confirm("Tem certeza que deseja excluir TODOS os usuários?")) {
        localStorage.removeItem('usuariosCadastrados');

        renderizarLista();
    }
}

function limparCampos() {
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
}

function pesquisarItens() {
    const termo = document.getElementById('pesquisaInput').value.toLowerCase();
    const usuarios = JSON.parse(localStorage.getItem('usuariosCadastrados')) || [];

    const resultados = usuarios.filter(usuario => {
        return usuario.nome.toLowerCase().includes(termo) || 
               usuario.email.toLowerCase().includes(termo);
    });

    renderizarLista(resultados);
}