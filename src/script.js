const botaoAbrirModal = document.getElementById('openModalBtn');
const sobreposicaoModal = document.getElementById('modalOverlay');
const botaoFecharModal = document.getElementById('closeModalBtn');
const botaoCancelar = document.getElementById('cancelBtn');
const botaoEnviar = document.getElementById('submitBtn');
const escalaAvaliacao = document.getElementById('ratingScale');

let avaliacaoSelecionada = null;

// Cria botões de 1 a 10
for (let i = 1; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.className = 'rating-btn';
    btn.textContent = i;
    btn.setAttribute('data-value', i);
    btn.setAttribute('type', 'button');
    btn.addEventListener('click', function () {
        document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        avaliacaoSelecionada = i;
        botaoEnviar.disabled = false;
    });
    escalaAvaliacao.appendChild(btn);
}

function abrirModal() {
    sobreposicaoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    // Reseta seleção
    document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
    avaliacaoSelecionada = null;
    botaoEnviar.disabled = true;
}

function fecharModal() {
    sobreposicaoModal.style.display = 'none';
    document.body.style.overflow = '';
}

botaoAbrirModal.addEventListener('click', abrirModal);
botaoFecharModal.addEventListener('click', fecharModal);
botaoCancelar.addEventListener('click', fecharModal);

// Fecha ao clicar fora do modal
sobreposicaoModal.addEventListener('click', function (e) {
    if (e.target === sobreposicaoModal) fecharModal();
});

// Envia feedback e fecha modal
botaoEnviar.addEventListener('click', function () {
    // Aqui você pode enviar o feedback (avaliacaoSelecionada) para um backend, se quiser
    fecharModal();
    alert('Obrigado pelo feedback!');
});

// Acessibilidade: ESC fecha o modal
document.addEventListener('keydown', function (e) {
    if (sobreposicaoModal.style.display === 'flex' && e.key === 'Escape') {
        fecharModal();
    }
});