

const MOCK = {

  
  usuario: {
    id: 1,
    nome: "Júlia dos Anjos",
    iniciais: "AS",
    email: "julia.anjos@email.com",
    pontos: 850,
    streak: 5,
    nivel: "Ouro",
    totalConsultas: 12,
    comparecimentos: 11,
    taxaComparecimento: 91
  },

  
  consultas: [
    {
      id: 1,
      medico: "Dr. Carlos Mendes",
      especialidade: "Cardiologia",
      crm: "CRM-SP 45.231",
      data: "2026-04-15",
      hora: "14:30",
      clinica: "Care Plus – Itaim Bibi",
      endereco: "R. Padre João Manuel, 755 – Itaim Bibi",
      status: "pendente",
      tipo: "Presencial",
      distancia: "3.2 km",
      transito: "moderado",
      clima: "ensolarado",
      previsaoSaida: "Saia 30 min antes",
      lembreteEnviado: true
    },
    {
      id: 2,
      medico: "Dra. Fernanda Lima",
      especialidade: "Clínica Geral",
      crm: "CRM-SP 38.110",
      data: "2026-04-22",
      hora: "09:00",
      clinica: "Care Plus – Vila Olímpia",
      endereco: "Av. das Nações Unidas, 14.401 – Vila Olímpia",
      status: "confirmada",
      tipo: "Presencial",
      distancia: "5.8 km",
      transito: "leve",
      clima: "chuva_leve",
      previsaoSaida: "Saia 20 min antes",
      lembreteEnviado: true
    },
    {
      id: 3,
      medico: "Dr. Rafael Torres",
      especialidade: "Ortopedia",
      crm: "CRM-SP 52.774",
      data: "2026-05-05",
      hora: "11:00",
      clinica: "Care Plus – Faria Lima",
      endereco: "Av. Brigadeiro Faria Lima, 2.277 – Jardim Paulistano",
      status: "confirmada",
      tipo: "Teleconsulta",
      distancia: null,
      transito: null,
      clima: null,
      previsaoSaida: null,
      lembreteEnviado: false
    },
    {
      id: 4,
      medico: "Dra. Patrícia Nunes",
      especialidade: "Dermatologia",
      crm: "CRM-SP 61.003",
      data: "2026-03-10",
      hora: "16:00",
      clinica: "Care Plus – Itaim Bibi",
      endereco: "R. Padre João Manuel, 755 – Itaim Bibi",
      status: "realizada",
      tipo: "Presencial",
      distancia: "3.2 km",
      transito: null,
      clima: null,
      previsaoSaida: null,
      lembreteEnviado: true
    },
    {
      id: 5,
      medico: "Dr. Bruno Oliveira",
      especialidade: "Oftalmologia",
      crm: "CRM-SP 29.887",
      data: "2026-02-18",
      hora: "10:30",
      clinica: "Care Plus – Vila Olímpia",
      endereco: "Av. das Nações Unidas, 14.401 – Vila Olímpia",
      status: "realizada",
      tipo: "Presencial",
      distancia: "5.8 km",
      transito: null,
      clima: null,
      previsaoSaida: null,
      lembreteEnviado: true
    },
    {
      id: 6,
      medico: "Dra. Juliana Costa",
      especialidade: "Psicologia",
      crm: "CRP-SP 06/123456",
      data: "2026-01-25",
      hora: "15:00",
      clinica: "Care Plus – Faria Lima",
      endereco: "Av. Brigadeiro Faria Lima, 2.277 – Jardim Paulistano",
      status: "cancelada",
      tipo: "Teleconsulta",
      distancia: null,
      transito: null,
      clima: null,
      previsaoSaida: null,
      lembreteEnviado: true
    }
  ],

  
  conquistas: [
    {
      id: 1,
      nome: "Primeira Consulta",
      descricao: "Confirmou e compareceu à primeira consulta",
      icone: "🏆",
      desbloqueada: true,
      pontos: 50
    },
    {
      id: 2,
      nome: "Sequência de 3",
      descricao: "3 consultas confirmadas seguidas",
      icone: "🔥",
      desbloqueada: true,
      pontos: 100
    },
    {
      id: 3,
      nome: "Pontual",
      descricao: "Chegou antes do horário 5 vezes",
      icone: "⏱️",
      desbloqueada: true,
      pontos: 150
    },
    {
      id: 4,
      nome: "Sequência de 5",
      descricao: "5 consultas confirmadas seguidas",
      icone: "⭐",
      desbloqueada: true,
      pontos: 200
    },
    {
      id: 5,
      nome: "Cancelamento Responsável",
      descricao: "Cancelou com mais de 48h de antecedência",
      icone: "👍",
      desbloqueada: true,
      pontos: 75
    },
    {
      id: 6,
      nome: "Sequência de 10",
      descricao: "10 consultas confirmadas seguidas",
      icone: "💎",
      desbloqueada: false,
      pontos: 500
    },
    {
      id: 7,
      nome: "Embaixador da Saúde",
      descricao: "50 consultas confirmadas no total",
      icone: "🦸",
      desbloqueada: false,
      pontos: 1000
    },
    {
      id: 8,
      nome: "Explorador",
      descricao: "Consultou 3 especialidades diferentes",
      icone: "🗺️",
      desbloqueada: false,
      pontos: 200
    }
  ],

  
  recompensas: [
    {
      id: 1,
      nome: "10% em Farmácias Parceiras",
      descricao: "Desconto válido em mais de 200 farmácias da rede",
      icone: "💊",
      pontosNecessarios: 300,
      categoria: "Desconto",
      disponivel: true
    },
    {
      id: 2,
      nome: "Check-up Completo Gratuito",
      descricao: "Exame laboratorial completo sem custo",
      icone: "🩺",
      pontosNecessarios: 800,
      categoria: "Saúde",
      disponivel: true
    },
    {
      id: 3,
      nome: "Consulta Nutricional",
      descricao: "Uma consulta com nutricionista da rede Care Plus",
      icone: "🥗",
      pontosNecessarios: 600,
      categoria: "Saúde",
      disponivel: true
    },
    {
      id: 4,
      nome: "Voucher Netflix – 1 Mês",
      descricao: "Código de 1 mês do plano básico",
      icone: "🎬",
      pontosNecessarios: 500,
      categoria: "Entretenimento",
      disponivel: true
    },
    {
      id: 5,
      nome: "Kit Bem-Estar",
      descricao: "Kit com produtos de saúde e bem-estar selecionados",
      icone: "🎁",
      pontosNecessarios: 1200,
      categoria: "Presente",
      disponivel: true
    },
    {
      id: 6,
      nome: "Prioridade no Agendamento",
      descricao: "Acesso prioritário a consultas de alta demanda por 30 dias",
      icone: "⚡",
      pontosNecessarios: 400,
      categoria: "Benefício",
      disponivel: true
    }
  ],

  
  metas: [
    {
      id: 1,
      nome: "Sequência de 10 consultas",
      descricao: "Você está em ótima forma! Continue assim.",
      progresso: 5,
      total: 10,
      icone: "🔥",
      recompensa: "500 pontos + badge Diamante"
    },
    {
      id: 2,
      nome: "Explorar 3 especialidades",
      descricao: "Você consultou: Cardiologia, Dermatologia",
      progresso: 2,
      total: 3,
      icone: "🗺️",
      recompensa: "200 pontos + badge Explorador"
    },
    {
      id: 3,
      nome: "Acumular 1.000 pontos",
      descricao: "Você está quase lá!",
      progresso: 850,
      total: 1000,
      icone: "💰",
      recompensa: "Subir para nível Platina"
    }
  ],

  
  painel: {
    clinica: "Care Plus – Itaim Bibi",
    dataHoje: "09/04/2026",
    taxaHoje: 92,
    presentes: 44,
    totalAgendados: 48,
    noShows: 4,
    cancelamentos: 2,
    taxaSemanal: 90,
    altorisco: 8,

    semana: [
      { dia: "Seg", taxa: 88, presentes: 42, total: 48 },
      { dia: "Ter", taxa: 92, presentes: 44, total: 48 },
      { dia: "Qua", taxa: 85, presentes: 41, total: 48 },
      { dia: "Qui", taxa: 91, presentes: 43, total: 47 },
      { dia: "Sex", taxa: 78, presentes: 35, total: 45 }
    ],

    pacientesAltoRisco: [
      { nome: "João M.", horario: "14:00", medico: "Dr. Carlos Mendes", risco: "alto", motivo: "3 faltas anteriores" },
      { nome: "Maria S.", horario: "14:30", medico: "Dra. Fernanda Lima", risco: "alto", motivo: "Confirmação pendente há 48h" },
      { nome: "Pedro A.", horario: "15:00", medico: "Dr. Rafael Torres", risco: "medio", motivo: "1 falta anterior" },
      { nome: "Lucia O.", horario: "15:30", medico: "Dra. Patrícia Nunes", risco: "medio", motivo: "Confirmação pendente" },
      { nome: "Carlos B.", horario: "16:00", medico: "Dr. Bruno Oliveira", risco: "alto", motivo: "2 faltas + trânsito intenso na região" }
    ],

    agendaHoje: [
      { horario: "08:00", paciente: "Fernanda G.", medico: "Dra. Fernanda Lima", status: "presente", esp: "Clínica Geral" },
      { horario: "08:30", paciente: "Ricardo T.", medico: "Dr. Carlos Mendes", status: "presente", esp: "Cardiologia" },
      { horario: "09:00", paciente: "Andreia M.", medico: "Dr. Rafael Torres", status: "presente", esp: "Ortopedia" },
      { horario: "09:30", paciente: "Bruno N.", medico: "Dra. Patrícia Nunes", status: "no_show", esp: "Dermatologia" },
      { horario: "10:00", paciente: "Camila F.", medico: "Dr. Bruno Oliveira", status: "presente", esp: "Oftalmologia" },
      { horario: "10:30", paciente: "Daniel R.", medico: "Dra. Fernanda Lima", status: "aguardando", esp: "Clínica Geral" },
      { horario: "11:00", paciente: "Elena S.", medico: "Dr. Carlos Mendes", status: "aguardando", esp: "Cardiologia" },
      { horario: "14:00", paciente: "João M.", medico: "Dr. Carlos Mendes", status: "alto_risco", esp: "Cardiologia" },
      { horario: "14:30", paciente: "Maria S.", medico: "Dra. Fernanda Lima", status: "alto_risco", esp: "Clínica Geral" }
    ]
  }
};

const Helpers = {

  formatarData(dataStr) {
    const [ano, mes, dia] = dataStr.split('-');
    const meses = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
    return { dia, mes: meses[parseInt(mes) - 1], ano };
  },

  formatarDataCompleta(dataStr) {
    const { dia, mes, ano } = this.formatarData(dataStr);
    return `${dia} de ${mes}. de ${ano}`;
  },

  iconClima(tipo) {
    const map = {
      ensolarado: '☀️', chuva_leve: '🌦️', chuva_forte: '⛈️',
      nublado: '☁️', parcialmente_nublado: '⛅'
    };
    return map[tipo] || '🌡️';
  },

  iconTransito(nivel) {
    const map = { leve: '🟢', moderado: '🟡', intenso: '🔴' };
    return map[nivel] || '🟡';
  },

  labelTransito(nivel) {
    const map = { leve: 'Trânsito livre', moderado: 'Trânsito moderado', intenso: 'Trânsito intenso' };
    return map[nivel] || 'Trânsito normal';
  },

  iconStatus(status) {
    const map = {
      confirmada: '✅', pendente: '⏳', cancelada: '❌',
      realizada: '✔️', presente: '✅', no_show: '❌',
      aguardando: '⏳', alto_risco: '⚠️'
    };
    return map[status] || '📌';
  },

  classeStatus(status) {
    const map = {
      confirmada: 'status-confirmada', pendente: 'status-pendente',
      cancelada: 'status-cancelada', realizada: 'status-realizada',
      alto_risco: 'status-alto-risco'
    };
    return map[status] || 'status-pendente';
  },

  labelStatus(status) {
    const map = {
      confirmada: 'Confirmada', pendente: 'Aguardando confirmação',
      cancelada: 'Cancelada', realizada: 'Realizada', alto_risco: 'Alto Risco'
    };
    return map[status] || status;
  },

  diasParaConsulta(dataStr) {
    const hoje = new Date();
    const consulta = new Date(dataStr + 'T00:00:00');
    const diff = Math.ceil((consulta - hoje) / (1000 * 60 * 60 * 24));
    if (diff < 0)  return null;
    if (diff === 0) return 'Hoje';
    if (diff === 1) return 'Amanhã';
    return `Em ${diff} dias`;
  }
};
