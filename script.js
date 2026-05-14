document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnInterativo');
    const texto = document.getElementById('curiosidadeText');

    btn.addEventListener('click', () => {
        if (texto.classList.contains('hidden')) {
            texto.classList.remove('hidden');
            btn.textContent = 'Esconder curiosidade';
        } else {
            texto.classList.add('hidden');
            btn.textContent = 'Clique para ver uma curiosidade';
        }
    });
});