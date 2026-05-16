

document.addEventListener('DOMContentLoaded', () => {
  renderTopbar();
  renderAlertas();
  renderProximaConsulta();
  renderListaConsultas();
  renderConquistasResumo();
  renderStats();
  animarBarra('bar-platina', 85, 800);
  renderNotificacoes();
});

function renderTopbar() {
  const u = MOCK.usuario;
  document.getElementById('topbar-nome').textContent = u.nome.split(' ')[0];
  document.getElementById('topbar-pontos').textContent = u.pontos.toLocaleString('pt-BR');
  document.getElementById('sidebar-nome').textContent = u.nome;
  document.getElementById('sidebar-avatar').textContent = u.iniciais;
  document.getElementById('pontos-hero').textContent = u.pontos.toLocaleString('pt-BR');
  document.getElementById('streak-hero').textContent = u.streak;

  const ptsFaltam = 1000 - u.pontos;
  document.getElementById('pts-faltam').textContent = ptsFaltam;
  document.getElementById('pct-platina').textContent = u.pontos / 10 + '%';
  const hoje = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('topbar-data').textContent =
    hoje.toLocaleDateString('pt-BR', opts);
}

function renderAlertas() {
  const alertas = [
    {
      tipo: 'warning',
      icone: '🌧️',
      texto: 'Chuva prevista para quinta-feira (15/04). Planeje seu deslocamento com antecedência.'
    },
    {
      tipo: 'info',
      icone: '🔔',
      texto: 'Lembrete: você tem uma consulta com Dr. Carlos Mendes em 6 dias. Confirme sua presença!'
    }
  ];

  const container = document.getElementById('alertas-container');
  alertas.forEach(a => {
    const div = document.createElement('div');
    div.className = `alert-banner alert-${a.tipo} fade-up`;
    div.innerHTML = `<span>${a.icone}</span> ${a.texto}`;
    container.appendChild(div);
  });
}

function renderProximaConsulta() {
  const proximas = MOCK.consultas.filter(c =>
    c.status !== 'realizada' && c.status !== 'cancelada'
  ).sort((a, b) => new Date(a.data) - new Date(b.data));

  if (!proximas.length) return;
  const c = proximas[0];

  const dt = Helpers.formatarData(c.data);
  document.getElementById('pc-medico').textContent = c.medico;
  document.getElementById('pc-especialidade').textContent = c.especialidade;
  document.getElementById('pc-data').textContent = Helpers.formatarDataCompleta(c.data);
  document.getElementById('pc-hora').textContent = c.hora;
  document.getElementById('pc-clinica').textContent = c.clinica.replace('Care Plus – ', '');

  const dias = Helpers.diasParaConsulta(c.data);
  document.getElementById('pc-dias-badge').textContent = dias || 'Hoje!';
  const pills = document.getElementById('pc-pills');
  if (c.clima) {
    pills.innerHTML += `<span class="info-pill pill-weather">${Helpers.iconClima(c.clima)} ${c.clima.replace('_', ' ')}</span>`;
  }
  if (c.transito) {
    pills.innerHTML += `<span class="info-pill pill-traffic">${Helpers.iconTransito(c.transito)} ${Helpers.labelTransito(c.transito)}</span>`;
  }
  if (c.previsaoSaida) {
    pills.innerHTML += `<span class="info-pill pill-dist">🕐 ${c.previsaoSaida}</span>`;
  }
  if (c.distancia) {
    pills.innerHTML += `<span class="info-pill pill-dist">📍 ${c.distancia} de distância</span>`;
  }
}

function renderListaConsultas() {
  const proximas = MOCK.consultas.filter(c =>
    c.status !== 'realizada' && c.status !== 'cancelada'
  ).sort((a, b) => new Date(a.data) - new Date(b.data));

  const container = document.getElementById('lista-consultas-resumo');

  if (!proximas.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📅</span>
        <h5>Nenhuma consulta agendada</h5>
        <p>Você não tem consultas futuras no momento.</p>
      </div>`;
    return;
  }

  proximas.forEach((c, i) => {
    const dt = Helpers.formatarData(c.data);
    const borderClass = c.status === 'confirmada' ? 'confirmada-card' : '';
    const dias = Helpers.diasParaConsulta(c.data);

    container.innerHTML += `
      <div class="consult-card ${borderClass}" style="animation-delay:${i * 0.06}s;">
        <div class="d-flex align-items-center gap-3">
          <div class="consult-date-box">
            <div class="day">${dt.dia}</div>
            <div class="month">${dt.mes}</div>
          </div>
          <div class="flex-grow-1">
            <p class="consult-doctor mb-0">${c.medico}</p>
            <div class="consult-specialty">${c.especialidade}</div>
            <div class="d-flex flex-wrap gap-3 mt-1">
              <span class="consult-time">⏰ ${c.hora}</span>
              <span class="consult-time">🏥 ${c.clinica.replace('Care Plus – ', '')}</span>
              <span class="consult-time">📍 ${c.tipo}</span>
            </div>
          </div>
          <div class="d-flex flex-column align-items-end gap-2">
            <span class="status-badge ${Helpers.classeStatus(c.status)}">${Helpers.iconStatus(c.status)} ${Helpers.labelStatus(c.status)}</span>
            ${dias ? `<span style="font-size:.72rem; color:var(--text-muted);">${dias}</span>` : ''}
          </div>
        </div>
      </div>`;
  });
}

function renderConquistasResumo() {
  const desbloqueadas = MOCK.conquistas.filter(c => c.desbloqueada).slice(0, 5);
  const container = document.getElementById('conquistas-resumo');

  desbloqueadas.forEach(c => {
    const div = document.createElement('div');
    div.title = `${c.nome}: ${c.descricao}`;
    div.style.cssText = 'cursor:pointer; transition:transform .2s;';
    div.onmouseenter = () => div.style.transform = 'scale(1.1)';
    div.onmouseleave = () => div.style.transform = 'scale(1)';
    div.innerHTML = `
      <div style="width:52px; height:52px; background:linear-gradient(135deg,#FEF3C7,#FFFBEB);
           border:2px solid var(--warning); border-radius:10px; display:flex;
           align-items:center; justify-content:center; font-size:1.5rem;">
        ${c.icone}
      </div>`;
    container.appendChild(div);
  });
  const total = MOCK.conquistas.filter(c => c.desbloqueada).length;
  const totalAll = MOCK.conquistas.length;
  if (totalAll > 5) {
    const link = document.createElement('a');
    link.href = 'recompensas.html';
    link.style.cssText = 'text-decoration:none;';
    link.innerHTML = `
      <div style="width:52px; height:52px; background:var(--bg); border:2px dashed var(--border);
           border-radius:10px; display:flex; align-items:center; justify-content:center;
           font-size:.72rem; font-weight:700; color:var(--text-muted); text-align:center; line-height:1.2;">
        +${totalAll - 5}
      </div>`;
    container.appendChild(link);
  }
}

function renderStats() {
  const u = MOCK.usuario;
  document.getElementById('stat-total').textContent = u.totalConsultas;
  document.getElementById('stat-taxa').textContent = u.taxaComparecimento + '%';
  document.getElementById('stat-comp-label').textContent = `${u.comparecimentos} / ${u.totalConsultas}`;
  animarBarra('bar-comparecimento', u.taxaComparecimento, 1000);
}

function animarBarra(id, pct, delay = 0) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.style.width = pct + '%';
  }, delay);
}

function renderNotificacoes() {
  const notifs = [
    { icone: '⏰', texto: 'Lembrete: consulta com Dr. Carlos Mendes em 6 dias', tempo: 'Agora', tipo: 'info' },
    { icone: '🏆', texto: 'Parabéns! Você desbloqueou a conquista "Sequência de 5"', tempo: '2 dias atrás', tipo: 'success' },
    { icone: '🌧️', texto: 'Chuva prevista no dia da sua consulta (15/04). Planeje-se!', tempo: '3 dias atrás', tipo: 'warning' },
    { icone: '⭐', texto: 'Você ganhou 150 pontos por confirmar sua consulta', tempo: '5 dias atrás', tipo: 'success' },
  ];

  const container = document.getElementById('lista-notificacoes');
  notifs.forEach(n => {
    container.innerHTML += `
      <div style="padding:16px 20px; border-bottom:1px solid var(--border); display:flex; gap:12px; align-items:flex-start;">
        <span style="font-size:1.3rem; flex-shrink:0;">${n.icone}</span>
        <div>
          <div style="font-size:.875rem; font-weight:500; color:var(--text-dark);">${n.texto}</div>
          <div style="font-size:.72rem; color:var(--text-muted); margin-top:2px;">${n.tempo}</div>
        </div>
      </div>`;
  });
}

function mostrarNotificacoes() {
  const offcanvas = new bootstrap.Offcanvas(document.getElementById('offcanvasNotif'));
  offcanvas.show();
}

let consultaAtiva = null;

function confirmarConsulta(id) {
  consultaAtiva = id;
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;
  c.status = 'confirmada';
  mostrarToast('✅ Consulta confirmada com sucesso! +50 pontos', 'success');
  MOCK.usuario.pontos += 50;
  document.getElementById('topbar-pontos').textContent = MOCK.usuario.pontos.toLocaleString('pt-BR');
  document.getElementById('pontos-hero').textContent = MOCK.usuario.pontos.toLocaleString('pt-BR');
  document.getElementById('lista-consultas-resumo').innerHTML = '';
  renderListaConsultas();
}

function abrirReagendamento(id) {
  consultaAtiva = id;
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;

  document.getElementById('reagend-info').innerHTML =
    `<span>📋</span> Reagendando: <strong>${c.medico}</strong> – ${Helpers.formatarDataCompleta(c.data)} às ${c.hora}`;

  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  document.getElementById('nova-data').min = amanha.toISOString().split('T')[0];
  document.getElementById('nova-data').value = '';

  const modal = new bootstrap.Modal(document.getElementById('modalReagendamento'));
  modal.show();
}

function confirmarReagendamento() {
  const novaData = document.getElementById('nova-data').value;
  const novoHorario = document.getElementById('novo-horario').value;

  if (!novaData) {
    mostrarToast('⚠️ Selecione uma nova data.', 'warning');
    return;
  }
  const c = MOCK.consultas.find(c => c.id === consultaAtiva);
  if (c) {
    c.data = novaData;
    c.hora = novoHorario;
    c.status = 'pendente';
  }
  bootstrap.Modal.getInstance(document.getElementById('modalReagendamento')).hide();

  mostrarToast('📅 Consulta reagendada com sucesso!', 'success');
  renderProximaConsulta();
  document.getElementById('lista-consultas-resumo').innerHTML = '';
  renderListaConsultas();
}

function mostrarToast(texto, tipo = 'default') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast-cs ${tipo}`;
  toast.innerHTML = `<span>${texto}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut .3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function mostrarEmBreve() {
  mostrarToast('🚧 Funcionalidade em desenvolvimento', 'default');
}
