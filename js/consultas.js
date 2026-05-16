

let tabAtiva = 'proximas';
let consultaAtiva = null;

document.addEventListener('DOMContentLoaded', () => {
  popularFiltroEspecialidade();
  renderConsultas('proximas');
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  const amanhaStr = amanha.toISOString().split('T')[0];
  document.getElementById('nova-data').min = amanhaStr;
  document.getElementById('nova-data-pref').min = amanhaStr;
  document.getElementById('nova-data-pref').value = amanhaStr;
});

function popularFiltroEspecialidade() {
  const especialidades = [...new Set(MOCK.consultas.map(c => c.especialidade))].sort();
  const select = document.getElementById('filtro-especialidade');
  especialidades.forEach(e => {
    select.innerHTML += `<option value="${e}">${e}</option>`;
  });
}

function filtrarTab(aba, btn) {
  tabAtiva = aba;
  document.querySelectorAll('.tab-cs').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  aplicarFiltros();
}

function aplicarFiltros() {
  const esp = document.getElementById('filtro-especialidade').value;
  renderConsultas(tabAtiva, esp);
}

function renderConsultas(aba, espFiltro = '') {
  let lista = [...MOCK.consultas];
  if (aba === 'proximas') {
    lista = lista.filter(c => c.status !== 'realizada' && c.status !== 'cancelada');
    lista.sort((a, b) => new Date(a.data) - new Date(b.data));
  } else if (aba === 'historico') {
    lista = lista.filter(c => c.status === 'realizada' || c.status === 'cancelada');
    lista.sort((a, b) => new Date(b.data) - new Date(a.data));
  } else {
    lista.sort((a, b) => new Date(b.data) - new Date(a.data));
  }
  if (espFiltro) {
    lista = lista.filter(c => c.especialidade === espFiltro);
  }
  const labelMap = { proximas: 'próximas', historico: 'no histórico', todas: 'no total' };
  document.getElementById('contador-label').textContent =
    `${lista.length} consulta${lista.length !== 1 ? 's' : ''} ${labelMap[aba]}`;
  const container = document.getElementById('lista-consultas');
  container.innerHTML = '';

  if (!lista.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📭</span>
        <h5>Nenhuma consulta encontrada</h5>
        <p>Tente mudar os filtros ou agende uma nova consulta.</p>
      </div>`;
    return;
  }

  lista.forEach((c, i) => {
    container.appendChild(criarCardConsulta(c, i));
  });
}

function criarCardConsulta(c, index) {
  const dt = Helpers.formatarData(c.data);
  const dias = Helpers.diasParaConsulta(c.data);
  const isHistorico = c.status === 'realizada' || c.status === 'cancelada';
  const borderClass = c.status === 'confirmada' ? 'confirmada-card' : '';

  const wrapper = document.createElement('div');
  wrapper.className = `consult-card ${borderClass} fade-up`;
  wrapper.style.animationDelay = `${index * 0.05}s`;
  let pillsHtml = '';
  if (c.clima && !isHistorico) {
    pillsHtml += `<span class="info-pill pill-weather">${Helpers.iconClima(c.clima)} ${c.clima.replace('_', ' ')}</span>`;
  }
  if (c.transito && !isHistorico) {
    pillsHtml += `<span class="info-pill pill-traffic">${Helpers.iconTransito(c.transito)} ${Helpers.labelTransito(c.transito)}</span>`;
  }
  if (c.distancia && !isHistorico && c.tipo === 'Presencial') {
    pillsHtml += `<span class="info-pill pill-dist">📍 ${c.distancia}</span>`;
  }
  let botoesHtml = '';
  if (!isHistorico) {
    botoesHtml = `
      <div class="d-flex flex-wrap gap-2 mt-3 pt-3" style="border-top:1px solid var(--border);">
        ${c.status !== 'confirmada' ? `<button class="btn-cs-success" onclick="confirmarConsulta(${c.id})">✅ Confirmar</button>` : ''}
        <button class="btn-cs-outline" onclick="abrirReagendamento(${c.id})">📅 Reagendar</button>
        <button class="btn-cs-danger" onclick="abrirCancelamento(${c.id})">✖ Cancelar</button>
        <button class="btn-cs-outline" onclick="verDetalhes(${c.id})" style="margin-left:auto;">Ver detalhes →</button>
      </div>`;
  } else {
    botoesHtml = `
      <div class="d-flex flex-wrap gap-2 mt-3 pt-3" style="border-top:1px solid var(--border);">
        ${c.status === 'cancelada' ? `<button class="btn-cs-primary" onclick="abrirNovaConsulta()">🔄 Reagendar</button>` : ''}
        <button class="btn-cs-outline" onclick="verDetalhes(${c.id})" style="margin-left:auto;">Ver detalhes →</button>
      </div>`;
  }

  wrapper.innerHTML = `
    <div class="d-flex align-items-start gap-3">
      <div class="consult-date-box flex-shrink-0">
        <div class="day">${dt.dia}</div>
        <div class="month">${dt.mes}</div>
      </div>
      <div class="flex-grow-1">
        <div class="d-flex align-items-start justify-content-between flex-wrap gap-2">
          <div>
            <p class="consult-doctor mb-0">${c.medico}</p>
            <div class="consult-specialty">${c.especialidade} · ${c.crm}</div>
          </div>
          <div class="d-flex flex-column align-items-end gap-1">
            <span class="status-badge ${Helpers.classeStatus(c.status)}">
              ${Helpers.iconStatus(c.status)} ${Helpers.labelStatus(c.status)}
            </span>
            ${dias ? `<span style="font-size:.72rem; color:var(--text-muted);">${dias}</span>` : ''}
          </div>
        </div>
        <div class="d-flex flex-wrap gap-3 mt-2">
          <span class="consult-time">⏰ ${c.hora}</span>
          <span class="consult-time">${c.tipo === 'Teleconsulta' ? '💻' : '🏥'} ${c.tipo}</span>
          <span class="consult-time">📍 ${c.clinica.replace('Care Plus – ', '')}</span>
        </div>
        ${pillsHtml ? `<div class="info-pills">${pillsHtml}</div>` : ''}
        ${botoesHtml}
      </div>
    </div>`;

  return wrapper;
}

function confirmarConsulta(id) {
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;
  c.status = 'confirmada';
  mostrarToast('✅ Consulta confirmada! +50 pontos adicionados', 'success');
  aplicarFiltros();
}

function abrirReagendamento(id) {
  consultaAtiva = id;
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;
  document.getElementById('reagend-info').innerHTML =
    `<span>📋</span> <strong>${c.medico}</strong> · ${Helpers.formatarDataCompleta(c.data)} às ${c.hora}`;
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
  aplicarFiltros();
}

function abrirCancelamento(id) {
  consultaAtiva = id;
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;
  document.getElementById('cancel-info').innerHTML =
    `<span>⚠️</span> <strong>${c.medico}</strong> · ${Helpers.formatarDataCompleta(c.data)} às ${c.hora}`;
  document.getElementById('motivo-cancelamento').value = '';
  const modal = new bootstrap.Modal(document.getElementById('modalCancelamento'));
  modal.show();
}

function confirmarCancelamento() {
  const motivo = document.getElementById('motivo-cancelamento').value;
  if (!motivo) {
    mostrarToast('⚠️ Selecione um motivo para o cancelamento.', 'warning');
    return;
  }
  const c = MOCK.consultas.find(c => c.id === consultaAtiva);
  if (c) c.status = 'cancelada';
  bootstrap.Modal.getInstance(document.getElementById('modalCancelamento')).hide();
  mostrarToast('✖ Consulta cancelada. Lembre-se: cancelamentos antecipados geram pontos!', 'warning');
  aplicarFiltros();
}

function verDetalhes(id) {
  const c = MOCK.consultas.find(c => c.id === id);
  if (!c) return;

  const body = document.getElementById('modal-detalhes-body');
  const footer = document.getElementById('modal-detalhes-footer');

  body.innerHTML = `
    <div class="row g-3">
      <div class="col-md-6">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:4px;">Médico</div>
        <div style="font-weight:700; font-size:1rem;">${c.medico}</div>
        <div style="color:var(--primary); font-size:.85rem; font-weight:600;">${c.especialidade}</div>
        <div style="font-size:.78rem; color:var(--text-muted);">${c.crm}</div>
      </div>
      <div class="col-md-6">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:4px;">Status</div>
        <span class="status-badge ${Helpers.classeStatus(c.status)}">${Helpers.iconStatus(c.status)} ${Helpers.labelStatus(c.status)}</span>
      </div>
      <div class="col-md-6">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:4px;">Data & Horário</div>
        <div style="font-weight:600;">📆 ${Helpers.formatarDataCompleta(c.data)}</div>
        <div style="color:var(--text-muted); font-size:.85rem;">⏰ ${c.hora}</div>
      </div>
      <div class="col-md-6">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:4px;">Tipo de Atendimento</div>
        <div style="font-weight:600;">${c.tipo === 'Teleconsulta' ? '💻' : '🏥'} ${c.tipo}</div>
      </div>
      ${c.tipo !== 'Teleconsulta' ? `
      <div class="col-12">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:4px;">Local</div>
        <div style="font-weight:600;">${c.clinica}</div>
        <div style="font-size:.85rem; color:var(--text-muted);">📍 ${c.endereco}</div>
        ${c.distancia ? `<div style="font-size:.8rem; color:var(--secondary); margin-top:2px; font-weight:600;">📏 ${c.distancia} de distância</div>` : ''}
      </div>` : ''}
      ${c.transito || c.clima ? `
      <div class="col-12">
        <div style="font-size:.72rem; text-transform:uppercase; letter-spacing:.5px; color:var(--text-muted); font-weight:600; margin-bottom:8px;">Condições do Percurso</div>
        <div class="info-pills">
          ${c.clima ? `<span class="info-pill pill-weather">${Helpers.iconClima(c.clima)} ${c.clima.replace('_',' ')}</span>` : ''}
          ${c.transito ? `<span class="info-pill pill-traffic">${Helpers.iconTransito(c.transito)} ${Helpers.labelTransito(c.transito)}</span>` : ''}
          ${c.previsaoSaida ? `<span class="info-pill pill-dist">🕐 ${c.previsaoSaida}</span>` : ''}
        </div>
      </div>` : ''}
    </div>`;

  const isHistorico = c.status === 'realizada' || c.status === 'cancelada';
  if (!isHistorico) {
    footer.innerHTML = `
      ${c.status !== 'confirmada' ? `<button class="btn-cs-success" onclick="confirmarConsulta(${c.id}); bootstrap.Modal.getInstance(document.getElementById('modalDetalhes')).hide()">✅ Confirmar</button>` : ''}
      <button class="btn-cs-outline" onclick="bootstrap.Modal.getInstance(document.getElementById('modalDetalhes')).hide(); abrirReagendamento(${c.id})">📅 Reagendar</button>
      <button class="btn-cs-danger" onclick="bootstrap.Modal.getInstance(document.getElementById('modalDetalhes')).hide(); abrirCancelamento(${c.id})">✖ Cancelar</button>`;
  } else {
    footer.innerHTML = `<button class="btn-cs-outline" data-bs-dismiss="modal">Fechar</button>`;
  }

  new bootstrap.Modal(document.getElementById('modalDetalhes')).show();
}

function abrirNovaConsulta() {
  new bootstrap.Modal(document.getElementById('modalNovaConsulta')).show();
}

function salvarNovaConsulta() {
  const especialidade = document.getElementById('nova-especialidade').value;
  const unidade = document.getElementById('nova-unidade').value;
  const data = document.getElementById('nova-data-pref').value;
  const tipo = document.querySelector('input[name="tipo-atend"]:checked').value;

  if (!data) {
    mostrarToast('⚠️ Selecione uma data preferida.', 'warning');
    return;
  }
  const novaId = MOCK.consultas.length + 1;
  MOCK.consultas.push({
    id: novaId,
    medico: 'A definir',
    especialidade,
    crm: 'A definir',
    data,
    hora: '09:00',
    clinica: unidade,
    endereco: 'Endereço a confirmar',
    status: 'pendente',
    tipo,
    distancia: null, transito: null, clima: null, previsaoSaida: null,
    lembreteEnviado: false
  });

  bootstrap.Modal.getInstance(document.getElementById('modalNovaConsulta')).hide();
  mostrarToast('✅ Solicitação de agendamento enviada! Em breve você receberá a confirmação.', 'success');
  aplicarFiltros();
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
