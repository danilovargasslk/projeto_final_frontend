document.addEventListener('DOMContentLoaded', () => {
    const cadastroForm = document.getElementById('cadastroForm');
    const loginForm = document.getElementById('loginForm');

    if (cadastroForm) cadastroForm.addEventListener('submit', handleCadastro);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
});

function carregarUsuarios() {
    return JSON.parse(localStorage.getItem('usuariosCadastrados')) || [];
}

function salvarUsuarios(usuarios) {
    localStorage.setItem('usuariosCadastrados', JSON.stringify(usuarios));
}

function handleCadastro(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const senha = document.getElementById('password').value;
    const confirmar = document.getElementById('confirm-password').value;
    const role = document.getElementById('user-type').value || 'estudante';

    if (!nome || !email || !senha || !confirmar) {
        alert('Preencha todos os campos.');
        return;
    }

    if (senha !== confirmar) {
        alert('As senhas não coincidem.');
        return;
    }

    const usuarios = carregarUsuarios();

    if (usuarios.some(u => u.email === email)) {
        alert('Já existe um usuário cadastrado com esse e-mail.');
        return;
    }

    const novoUsuario = {
        nome,
        email,
        password: senha,
        role,
        data: new Date().toLocaleString('pt-BR')
    };

    usuarios.push(novoUsuario);
    salvarUsuarios(usuarios);

    alert('Cadastro realizado com sucesso! Você será redirecionado para o login.');
    window.location.href = 'login.html';
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim().toLowerCase();
    const senha = document.getElementById('password').value;

    const usuarios = carregarUsuarios();

    const usuario = usuarios.find(u => u.email === email && u.password === senha);

    if (!usuario) {
        alert('E-mail ou senha inválidos.');
        return;
    }

    // Salva sessão simples
    localStorage.setItem('usuarioLogado', JSON.stringify({
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
    }));

    // Redireciona conforme o tipo de usuário
    if (usuario.role === 'recrutador') {
        window.location.href = 'perfil_recrutador.html';
    } else {
        window.location.href = 'perfil_estudante.html';
    }
}

// Função auxiliar para sair (se necessário em perfis)
function logout() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'login.html';
}

// Exporta globalmente para uso em HTML (se preciso)
window.logout = logout;
