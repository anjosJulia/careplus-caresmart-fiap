

let resgateAtivo = null;

document.addEventListener('DOMContentLoaded', () => {
  const u = MOCK.usuario;
  document.getElementById('topbar-pontos').textContent = u.pontos.toLocaleString('pt-BR');
  document.getElementById('topbar-streak').textContent = u.streak;
  document.getElementById('pontos-big').textContent = u.pontos.toLocaleString('pt-BR');
  document.getElementById('streak-big').textContent = u.streak;
  document.getElementById('nivel-badge').textContent = `🥇 Nível ${u.nivel}`;

  renderNiveis();
  renderMetas();
  renderConquistas();
  renderRecompensas();
  renderComoGanhar();
});

function renderNiveis() {
  const niveis = [
    { nome: 'Bronze', min: 0, max: 300, icone: '🥉', cor: '#CD7F32' },
    { nome: 'Prata', min: 300, max: 600, icone: '🥈', cor: '#A8A9AD' },
    { nome: 'Ouro', min: 600, max: 1000, icone: '🥇', cor: '#FFD700' },
    { nome: 'Platina', min: 1000, max: 2000, icone: '💎', cor: '#00A878' }
  ];

  const pts = MOCK.usuario.pontos;
  const container = document.getElementById('niveis-container');

  niveis.forEach(n => {
    const concluido = pts >= n.max;
    const ativo = pts >= n.min && pts < n.max;
    const pct = concluido ? 100 : (ativo ? Math.round(((pts - n.min) / (n.max - n.min)) * 100) : 0);

    container.innerHTML += `
      <div style="margin-bottom:10px;">
        <div class="d-flex justify-content-between align-items-center mb-1" style="font-size:.75rem;">
          <span style="opacity:${ativo || concluido ? 1 : 0.5}; font-weight:${ativo ? 700 : 500};">
            ${n.icone} ${n.nome} ${ativo ? '← Você está aqui' : ''}
          </span>
          <span style="opacity:.65;">${n.min}–${n.max} pts</span>
        </div>
        <div class="progress-cs">
          <div class="progress-cs-bar" style="width:${pct}%; background:${n.cor}; transition:width 1.2s ease;"></div>
        </div>
      </div>`;
  });
}

function renderMetas() {
  const container = document.getElementById('metas-container');
  MOCK.metas.forEach((m, i) => {
    const pct = Math.round((m.progresso / m.total) * 100);
    container.innerHTML += `
      <div style="margin-bottom:20px; ${i > 0 ? 'padding-top:16px; border-top:1px solid var(--border);' : ''}">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div>
            <div style="font-weight:700; font-size:.95rem;">${m.icone} ${m.nome}</div>
            <div style="font-size:.78rem; color:var(--text-muted);">${m.descricao}</div>
          </div>
          <div style="text-align:right; flex-shrink:0; margin-left:12px;">
            <div style="font-size:1rem; font-weight:800; color:var(--primary);">${m.progresso}<span style="font-size:.75rem; color:var(--text-muted);">/${m.total}</span></div>
            <div style="font-size:.7rem; color:var(--text-muted);">${pct}%</div>
          </div>
        </div>
        <div class="progress-cs">
          <div class="progress-cs-bar ${pct >= 80 ? 'bar-success' : 'bar-primary'}" data-pct="${pct}" style="width:0%"></div>
        </div>
        <div style="font-size:.72rem; color:var(--accent); font-weight:600; margin-top:4px;">🎁 Recompensa: ${m.recompensa}</div>
      </div>`;
  });
  setTimeout(() => {
    document.querySelectorAll('[data-pct]').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 300);
}

function renderConquistas() {
  const total = MOCK.conquistas.length;
  const desbloqueadas = MOCK.conquistas.filter(c => c.desbloqueada).length;
  document.getElementById('conquistas-subtitulo').textContent =
    `${desbloqueadas} de ${total} conquistas desbloqueadas`;

  const grid = document.getElementById('conquistas-grid');
  MOCK.conquistas.forEach(c => {
    const div = document.createElement('div');
    div.className = `achievement-item ${c.desbloqueada ? 'unlocked' : 'locked'}`;
    div.title = c.desbloqueada ? `+${c.pontos} pts` : 'Bloqueada';
    div.innerHTML = `
      ${c.desbloqueada ? `<div class="achievement-check">✓</div>` : ''}
      <span class="achievement-icon">${c.icone}</span>
      <div class="achievement-name">${c.nome}</div>
      <div class="achievement-desc">${c.descricao}</div>
      ${c.desbloqueada
        ? `<div style="font-size:.68rem; color:var(--accent); font-weight:700; margin-top:4px;">+${c.pontos} pts</div>`
        : `<div style="font-size:.68rem; color:var(--text-muted); margin-top:4px;">🔒 Bloqueada</div>`
      }`;
    grid.appendChild(div);
  });
}

function renderRecompensas(categoriaFiltro = '') {
  let lista = MOCK.recompensas;
  if (categoriaFiltro) lista = lista.filter(r => r.categoria === categoriaFiltro);

  const container = document.getElementById('recompensas-container');
  container.innerHTML = '';
  const pts = MOCK.usuario.pontos;

  if (!lista.length) {
    container.innerHTML = '<p style="color:var(--text-muted); padding:16px 0;">Nenhuma recompensa nesta categoria.</p>';
    return;
  }

  lista.forEach(r => {
    const podeResgatar = pts >= r.pontosNecessarios;
    const pct = Math.min(100, Math.round((pts / r.pontosNecessarios) * 100));

    const div = document.createElement('div');
    div.className = 'reward-card mb-3';
    div.style.opacity = podeResgatar ? '1' : '0.75';
    div.innerHTML = `
      <div class="reward-icon-box">${r.icone}</div>
      <div class="flex-grow-1">
        <p class="reward-name mb-0">${r.nome}</p>
        <p class="reward-desc">${r.descricao}</p>
        <div class="d-flex align-items-center gap-2">
          <span class="reward-points">⭐ ${r.pontosNecessarios.toLocaleString('pt-BR')} pts</span>
          <span style="font-size:.68rem; color:var(--text-muted);">· ${r.categoria}</span>
        </div>
        ${!podeResgatar ? `
          <div style="margin-top:6px;">
            <div class="progress-cs" style="height:4px;">
              <div class="progress-cs-bar bar-primary" style="width:${pct}%"></div>
            </div>
            <div style="font-size:.7rem; color:var(--text-muted); margin-top:2px;">
              Faltam ${(r.pontosNecessarios - pts).toLocaleString('pt-BR')} pts
            </div>
          </div>` : ''}
      </div>
      <button class="btn-redeem" onclick="abrirResgate(${r.id})" ${!podeResgatar ? 'disabled' : ''}>
        ${podeResgatar ? 'Resgatar' : 'Insuficiente'}
      </button>`;
    container.appendChild(div);
  });
}

function filtrarRecompensas() {
  const cat = document.getElementById('filtro-categoria').value;
  renderRecompensas(cat);
}

function abrirResgate(id) {
  resgateAtivo = id;
  const r = MOCK.recompensas.find(r => r.id === id);
  if (!r) return;

  document.getElementById('resgate-body').innerHTML = `
    <div style="text-align:center; padding:16px 0;">
      <div style="font-size:3rem; margin-bottom:12px;">${r.icone}</div>
      <h4 style="font-weight:800;">${r.nome}</h4>
      <p style="color:var(--text-muted);">${r.descricao}</p>
      <div style="margin:16px 0; padding:16px; background:var(--bg); border-radius:var(--radius-sm);">
        <div style="font-size:.8rem; color:var(--text-muted); margin-bottom:4px;">Custo do resgate</div>
        <div style="font-size:1.8rem; font-weight:900; color:var(--accent);">⭐ ${r.pontosNecessarios.toLocaleString('pt-BR')} pts</div>
        <div style="font-size:.8rem; color:var(--text-muted); margin-top:4px;">
          Seu saldo após: <strong style="color:var(--primary);">${(MOCK.usuario.pontos - r.pontosNecessarios).toLocaleString('pt-BR')} pts</strong>
        </div>
      </div>
      <div class="alert-banner alert-info">
        <span>ℹ️</span> O código será enviado para ${MOCK.usuario.email} em até 24h após o resgate.
      </div>
    </div>`;

  new bootstrap.Modal(document.getElementById('modalResgate')).show();
}

function confirmarResgate() {
  const r = MOCK.recompensas.find(r => r.id === resgateAtivo);
  if (!r) return;

  MOCK.usuario.pontos -= r.pontosNecessarios;
  document.getElementById('topbar-pontos').textContent = MOCK.usuario.pontos.toLocaleString('pt-BR');
  document.getElementById('pontos-big').textContent = MOCK.usuario.pontos.toLocaleString('pt-BR');

  bootstrap.Modal.getInstance(document.getElementById('modalResgate')).hide();
  mostrarToast(`🎉 "${r.nome}" resgatado com sucesso! Verifique seu e-mail.`, 'success');
  filtrarRecompensas();
}

function renderComoGanhar() {
  const itens = [
    { icone: '✅', titulo: 'Confirmar consulta', pts: '+50 pts', desc: 'Ao confirmar sua presença' },
    { icone: '🏃', titulo: 'Comparecer à consulta', pts: '+100 pts', desc: 'Comparecimento confirmado' },
    { icone: '👍', titulo: 'Cancelamento responsável', pts: '+75 pts', desc: 'Cancelar com +48h de antecedência' },
    { icone: '🔥', titulo: 'Streak de consultas', pts: '+200 pts', desc: 'A cada 5 consultas seguidas' },
    { icone: '⭐', titulo: 'Primeira consulta', pts: '+50 pts', desc: 'Ao criar sua conta' },
    { icone: '🗺️', titulo: 'Nova especialidade', pts: '+30 pts', desc: 'Ao consultar uma nova especialidade' }
  ];

  const container = document.getElementById('como-ganhar');
  itens.forEach(item => {
    container.innerHTML += `
      <div class="col-md-4 col-sm-6">
        <div style="display:flex; align-items:center; gap:12px; padding:16px; background:var(--bg); border-radius:var(--radius-sm);">
          <div style="font-size:1.6rem; flex-shrink:0;">${item.icone}</div>
          <div>
            <div style="font-weight:700; font-size:.875rem;">${item.titulo}</div>
            <div style="font-size:.78rem; color:var(--text-muted);">${item.desc}</div>
          </div>
          <div style="margin-left:auto; flex-shrink:0; font-weight:800; color:var(--accent); font-size:.85rem;">${item.pts}</div>
        </div>
      </div>`;
  });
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
  }, 4000);
}
