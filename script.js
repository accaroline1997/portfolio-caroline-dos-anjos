// Seleciona o formulário
const form = document.getElementById('form-contato');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio real para não recarregar a página - cite: 60

    // Pega os valores dos campos
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação simples cite - 58
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // Validação de formato de e-mail - cite: 59
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um e-mail válido!');
        return;
    }

    // Simulação de envio com sucesso - cite: 60
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
    
    // Limpar o formulário
    form.reset();
});

// Funcionalidade extra: alternar tema claro/escuro - cite: 63
const themeButton = document.getElementById('toggle-theme');
themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});