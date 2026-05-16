

document.addEventListener('DOMContentLoaded', () => {
  renderTopbar();
  renderMetricas();
  renderGraficoSemanal();
  renderDistribuicao();
  renderAltoRisco();
  renderAgenda();
  iniciarRelogio();
});

function renderTopbar() {
  const p = MOCK.painel;
  document.getElementById('topbar-info').textContent =
    `${p.clinica} · ${p.dataHoje}`;
  document.getElementById('count-risco').textContent =
    p.pacientesAltoRisco.filter(p => p.risco === 'alto').length;
}

function iniciarRelogio() {
  function atualizar() {
    const agora = new Date();
    document.getElementById('topbar-hora').textContent =
      agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  atualizar();
  setInterval(atualizar, 60000);
}

function renderMetricas() {
  const p = MOCK.painel;
  document.getElementById('taxa-hoje').textContent = p.taxaHoje + '%';
  document.getElementById('presentes-hoje').textContent = `${p.presentes}/${p.totalAgendados}`;
  document.getElementById('noshows-hoje').textContent = p.noShows;
  document.getElementById('taxa-semanal').textContent = p.taxaSemanal + '%';
}

function renderGraficoSemanal() {
  const container = document.getElementById('grafico-semanal');
  const semana = MOCK.painel.semana;
  const maxTaxa = 100;

  semana.forEach((d, i) => {
    const alturaPercent = (d.taxa / maxTaxa) * 100;
    let cor = 'var(--primary)';
    if (d.taxa < 75) cor = 'var(--danger)';
    else if (d.taxa < 90) cor = 'var(--warning)';

    const item = document.createElement('div');
    item.className = 'bar-item';
    item.title = `${d.dia}: ${d.taxa}% (${d.presentes}/${d.total})`;
    item.innerHTML = `
      <div class="bar-value">${d.taxa}%</div>
      <div class="bar-fill" data-height="${alturaPercent}" style="height:0%; background:${cor}; cursor:pointer;"
        onclick="mostrarToast('${d.dia}: ${d.presentes} de ${d.total} pacientes compareceram (${d.taxa}%)','default')">
      </div>
      <div class="bar-label">${d.dia}</div>`;
    container.appendChild(item);
  });
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.transition = 'height 1s ease';
      bar.style.height = bar.dataset.height + '%';
    });
  }, 300);
}

function renderDistribuicao() {
  const p = MOCK.painel;
  const itens = [
    { label: 'Presentes', valor: p.presentes, cor: 'var(--secondary)', icone: '✅' },
    { label: 'No-Shows', valor: p.noShows, cor: 'var(--danger)', icone: '❌' },
    { label: 'Cancelamentos', valor: p.cancelamentos, cor: 'var(--warning)', icone: '↩️' },
    { label: 'Aguardando', valor: p.totalAgendados - p.presentes - p.noShows - p.cancelamentos, cor: 'var(--primary)', icone: '⏳' }
  ];

  const container = document.getElementById('distribuicao-container');
  itens.forEach(item => {
    const pct = Math.round((item.valor / p.totalAgendados) * 100);
    container.innerHTML += `
      <div style="margin-bottom:16px;">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span style="font-size:.875rem; font-weight:600;">${item.icone} ${item.label}</span>
          <span style="font-size:.875rem; font-weight:800;">${item.valor} <span style="font-weight:400; color:var(--text-muted);">(${pct}%)</span></span>
        </div>
        <div class="progress-cs">
          <div class="progress-cs-bar" data-pct="${pct}" style="width:0%; background:${item.cor};"></div>
        </div>
      </div>`;
  });

  setTimeout(() => {
    container.querySelectorAll('[data-pct]').forEach(bar => {
      bar.style.transition = 'width 1s ease';
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 400);
}

function renderAltoRisco() {
  const container = document.getElementById('lista-risco');
  const lista = MOCK.painel.pacientesAltoRisco;

  lista.forEach(p => {
    const corRisco = p.risco === 'alto' ? 'var(--danger)' : 'var(--warning)';
    const badgeClass = p.risco === 'alto' ? 'status-alto-risco' : 'status-pendente';
    const labelRisco = p.risco === 'alto' ? '⚠️ Alto Risco' : '🟡 Médio Risco';

    container.innerHTML += `
      <div class="risk-row">
        <div class="d-flex align-items-center gap-3 flex-grow-1">
          <div style="width:38px; height:38px; border-radius:50%; background:${corRisco}22;
               border:2px solid ${corRisco}; display:flex; align-items:center; justify-content:center;
               font-size:.8rem; font-weight:800; color:${corRisco}; flex-shrink:0;">
            ${p.nome.split(' ').map(w => w[0]).join('').slice(0,2)}
          </div>
          <div>
            <div style="font-weight:700; font-size:.9rem;">${p.nome}</div>
            <div style="font-size:.75rem; color:var(--text-muted);">${p.horario} · ${p.medico}</div>
            <div style="font-size:.72rem; color:${corRisco}; font-weight:600; margin-top:2px;">${p.motivo}</div>
          </div>
        </div>
        <div class="d-flex flex-column align-items-end gap-2">
          <span class="status-badge ${badgeClass}" style="font-size:.7rem;">${labelRisco}</span>
          <button class="btn-cs-outline" style="font-size:.72rem; padding:4px 10px;"
            onclick="enviarLembrete('${p.nome}')">
            📱 Lembrete
          </button>
        </div>
      </div>`;
  });
}

function renderAgenda() {
  const tbody = document.getElementById('tabela-agenda');

  MOCK.painel.agendaHoje.forEach(item => {
    const statusMap = {
      presente: { classe: 'status-confirmada', label: '✅ Presente' },
      no_show: { classe: 'status-cancelada', label: '❌ No-show' },
      aguardando: { classe: 'status-pendente', label: '⏳ Aguardando' },
      alto_risco: { classe: 'status-alto-risco', label: '⚠️ Alto Risco' }
    };

    const s = statusMap[item.status] || { classe: 'status-pendente', label: item.status };

    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--border)';
    tr.style.transition = 'background .15s';
    tr.onmouseenter = () => tr.style.background = 'var(--bg)';
    tr.onmouseleave = () => tr.style.background = 'transparent';

    let acaoBotao = '';
    if (item.status === 'aguardando' || item.status === 'alto_risco') {
      acaoBotao = `<button class="btn-cs-outline" style="font-size:.72rem; padding:4px 10px;"
        onclick="enviarLembrete('${item.paciente}')">📱 Lembrete</button>`;
    } else if (item.status === 'no_show') {
      acaoBotao = `<button class="btn-cs-outline" style="font-size:.72rem; padding:4px 10px; color:var(--danger); border-color:var(--danger);"
        onclick="mostrarToast('Horário liberado para próximo paciente','default')">♻️ Liberar</button>`;
    } else {
      acaoBotao = `<span style="font-size:.72rem; color:var(--text-muted);">—</span>`;
    }

    tr.innerHTML = `
      <td style="padding:12px; font-weight:700; color:var(--primary); white-space:nowrap;">${item.horario}</td>
      <td style="padding:12px;">${item.paciente}</td>
      <td style="padding:12px; color:var(--text-muted); font-size:.82rem;">${item.medico}<br><span style="font-size:.72rem;">${item.esp}</span></td>
      <td style="padding:12px;"><span class="status-badge ${s.classe}" style="font-size:.72rem;">${s.label}</span></td>
      <td style="padding:12px;">${acaoBotao}</td>`;

    tbody.appendChild(tr);
  });
}

function enviarLembrete(nome) {
  mostrarToast(`📱 Lembrete enviado para ${nome} via WhatsApp e SMS!`, 'success');
}

function simularAtualizacao() {
  mostrarToast('🔄 Dados atualizados com sucesso!', 'success');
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
