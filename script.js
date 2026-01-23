const inputNome = document.querySelector('input[name="nome"]');
const mensagem = document.querySelector('.mensagem');
const botaoEnviar = document.querySelector('button[type="submit"]');

function validarNome(nome) {
    const nomeRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    return nomeRegex.test(nome);
}

botaoEnviar.addEventListener('click', function(event) {
    event.preventDefault();
    const nome = inputNome.value.trim();

    if (validarNome(nome)) {
        mensagem.textContent = `Bem Vindo ${nome}!`;
        inputNome.value = '';
    } else {
        mensagem.textContent = 'Por favor, insira um nome válido (apenas letras e espaços).';
        mensagem.style.color = 'red';
    }
});

inputNome.addEventListener('input', function() {
    mensagem.textContent = '';
}); 