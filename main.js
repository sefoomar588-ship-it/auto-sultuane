// Formulário - salvar localmente
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = {
        Nome: form.Nome.value,
        Telefone: form.Telefone.value,
        Servico: form.Servico.value,
        Mensagem: form.Mensagem.value,
        Data: new Date().toLocaleString()
    };
    let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.push(data);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    msg.textContent='Pedido enviado com sucesso! ✔️';
    form.reset();
});

// Fade-in simples
const faders = document.querySelectorAll('.card, .section-title, .hero h2, .hero p, .btn');
window.addEventListener('scroll', ()=>{
    faders.forEach(fader=>{
        const top = fader.getBoundingClientRect().top;
        if(top < window.innerHeight - 50) fader.style.opacity = 1;
    });
});

