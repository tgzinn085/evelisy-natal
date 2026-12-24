(function () {
  const elDias = document.getElementById('dias');
  const elLegenda = document.getElementById('contadorLegenda');
  const btnModo = document.getElementById('btnModo');
  const capa = document.getElementById('capa');
  const btnAbrir = document.getElementById('btnAbrir');
  const audio = document.getElementById('trilhaNatal');
  const btnMusica = document.getElementById('btnMusica');
  const cena = document.getElementById('cena');
  const btnCaixa = document.getElementById('btnCaixa');
  const btnFecharCena = document.getElementById('btnFecharCena');
  const env = document.getElementById('env');
  const noel = document.getElementById('noel');
  const toast = document.getElementById('toast');

  // Altere para a data inicial desejada (ANO, MES - 1, DIA)
  const DATA_INICIAL = new Date(2025, 11, 25);
  let modoContagemRegressiva = false;
  let toastTimer = null;

  function mostrarMensagem(texto) {
    if (!toast) return;
    toast.textContent = texto;
    toast.classList.add('visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visivel'), 3200);
  }

  function inicioDoDiaLocal(data) {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate());
  }

  function proximoNatal(hoje) {
    let natal = new Date(hoje.getFullYear(), 11, 25);
    if (inicioDoDiaLocal(hoje) > natal) {
      natal = new Date(hoje.getFullYear() + 1, 11, 25);
    }
    return natal;
  }

  function atualizarContadorDias() {
    if (!elDias) return;
    const hojeLocal = inicioDoDiaLocal(new Date());
    const msPorDia = 24 * 60 * 60 * 1000;

    if (modoContagemRegressiva) {
      const alvo = proximoNatal(hojeLocal);
      const diasRestantes = Math.max(0, Math.round((alvo - hojeLocal) / msPorDia));
      elDias.textContent = String(diasRestantes);
      if (elLegenda) elLegenda.textContent = 'para o próximo Natal';
      if (btnModo) btnModo.textContent = 'Modo: Contagem regressiva';
      return;
    }

    const origemLocal = inicioDoDiaLocal(DATA_INICIAL);
    const diasDecorridos = Math.max(0, Math.round((hojeLocal - origemLocal) / msPorDia));
    elDias.textContent = String(diasDecorridos);
    if (elLegenda) elLegenda.textContent = 'desde 25/12/2025';
    if (btnModo) btnModo.textContent = 'Modo: Desde o início';
  }

  function atualizarBotaoMusica() {
    if (!btnMusica || !audio) return;
    btnMusica.textContent = audio.paused ? 'Música: Pausada' : 'Música: Tocando';
  }

  if (btnAbrir && capa) {
    btnAbrir.addEventListener('click', () => {
      capa.classList.add('escondida');
      if (noel) noel.classList.add('ativo');
      if (audio) {
        audio.play().catch(() => {}).finally(atualizarBotaoMusica);
      }
    });
  }

  if (btnMusica && audio) {
    btnMusica.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => mostrarMensagem('Adicione audio.mp3 na raiz para tocar a música.')).finally(atualizarBotaoMusica);
      } else {
        audio.pause();
        atualizarBotaoMusica();
      }
    });
  }

  if (btnModo) {
    btnModo.addEventListener('click', () => {
      modoContagemRegressiva = !modoContagemRegressiva;
      atualizarContadorDias();
    });
  }

  document.querySelectorAll('.bola, .presente:not(#btnCaixa)').forEach((el) => {
    el.addEventListener('click', () => {
      const msg = el.getAttribute('data-msg');
      if (msg) mostrarMensagem(msg);
    });
  });

  if (btnCaixa && cena) {
    btnCaixa.addEventListener('click', () => {
      cena.classList.add('ativa');
      cena.setAttribute('aria-hidden', 'false');
    });
  }

  if (btnFecharCena && cena) {
    btnFecharCena.addEventListener('click', () => {
      cena.classList.remove('ativa');
      cena.setAttribute('aria-hidden', 'true');
    });
  }

  if (env) {
    const abrirCarta = () => mostrarMensagem('Para Evelisy: feliz Natal e um ano iluminado!');
    env.addEventListener('click', abrirCarta);
    env.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirCarta();
      }
    });
  }

  atualizarContadorDias();
  atualizarBotaoMusica();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) atualizarContadorDias();
  });
  window.addEventListener('focus', atualizarContadorDias);
  setInterval(atualizarContadorDias, 60 * 60 * 1000);
})();
