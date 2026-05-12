const botao = document.querySelector('.botao');
const senhaTexto = document.querySelector('.senha');

function gerarSenha(tamanho = 15) {
    const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
    const numeros = '0123456789';
    const simbolos = '!@#$%^&*()_+[]{}<>?';
    
    const todosCaracteres = letrasMaiusculas + letrasMinusculas + numeros + simbolos;
    let senha = '';

    senha += letrasMaiusculas[Math.floor(Math.random() * letrasMaiusculas.length)];
    senha += letrasMinusculas[Math.floor(Math.random() * letrasMinusculas.length)];
    senha += numeros[Math.floor(Math.random() * numeros.length)];
    senha += simbolos[Math.floor(Math.random() * simbolos.length)];

    for (let i = senha.length; i < tamanho; i++) {
        senha += todosCaracteres[Math.floor(Math.random() * todosCaracteres.length)];
    }

    senha = senha.split('').sort(() => Math.random() - 0.5).join('');
    return senha;
}

botao.addEventListener('click', () => {
    const senhaGerada = gerarSenha(15);
    senhaTexto.textContent = senhaGerada;
});
