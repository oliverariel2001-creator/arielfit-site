const ALUNOS_DEMO = {
  'ariel.o': {
    nome: 'Ariel Oliveira',
    senha: 'treino123',
    plano: 'Híbrido',
    proximaAvaliacao: '05/08/2026',
    mensagemTreinador: 'Ótima evolução na carga do agachamento essa semana! Vamos manter o foco na hidratação e no sono para acelerar a recuperação. Qualquer dúvida, me chama no WhatsApp. 💪',
    mesociclo: [
      {
        semana: 'Semana 1 (14–20 Jul)',
        atual: false,
        treinos: [
          { dia: 'Segunda — Peito e Tríceps', exercicios: 'Supino, crucifixo, tríceps corda — 4x12', status: 'concluido' },
          { dia: 'Quarta — Costas e Bíceps', exercicios: 'Puxada, remada, rosca direta — 4x12', status: 'concluido' },
          { dia: 'Sexta — Pernas', exercicios: 'Agachamento, leg press, cadeira extensora — 4x12', status: 'concluido' },
          { dia: 'Sábado — Full Body', exercicios: 'Circuito funcional — 3 voltas', status: 'concluido' },
        ],
      },
      {
        semana: 'Semana 2 (21–27 Jul)',
        atual: true,
        treinos: [
          { dia: 'Segunda — Peito e Tríceps', exercicios: 'Supino, crucifixo, tríceps corda — 4x12', status: 'concluido' },
          { dia: 'Quarta — Costas e Bíceps', exercicios: 'Puxada, remada, rosca direta — 4x12', status: 'concluido' },
          { dia: 'Sexta — Pernas', exercicios: 'Agachamento, leg press, cadeira extensora — 4x12', status: 'concluido' },
          { dia: 'Sábado — Full Body', exercicios: 'Circuito funcional — 3 voltas', status: 'pendente' },
        ],
      },
      {
        semana: 'Semana 3 (28 Jul–03 Ago)',
        atual: false,
        treinos: [
          { dia: 'Segunda — Peito e Tríceps', exercicios: 'Supino inclinado, crucifixo, tríceps testa — 4x10', status: 'pendente' },
          { dia: 'Quarta — Costas e Bíceps', exercicios: 'Puxada frontal, remada baixa, rosca alternada — 4x10', status: 'pendente' },
          { dia: 'Sexta — Pernas', exercicios: 'Agachamento livre, avanço, cadeira flexora — 4x10', status: 'pendente' },
          { dia: 'Sábado — Full Body', exercicios: 'Circuito funcional — 4 voltas', status: 'pendente' },
        ],
      },
      {
        semana: 'Semana 4 (04–10 Ago)',
        atual: false,
        treinos: [
          { dia: 'Segunda — Peito e Tríceps', exercicios: 'Supino reto, crossover, tríceps francês — 4x10', status: 'pendente' },
          { dia: 'Quarta — Costas e Bíceps', exercicios: 'Barra fixa assistida, remada curvada, rosca martelo — 4x10', status: 'pendente' },
          { dia: 'Sexta — Pernas', exercicios: 'Agachamento livre, stiff, panturrilha — 4x10', status: 'pendente' },
          { dia: 'Sábado — Avaliação física', exercicios: 'Reavaliação de medidas e composição corporal', status: 'pendente' },
        ],
      },
    ],
    metas: {
      fisicas: [
        { titulo: 'Peso corporal', atual: 66, objetivo: 62, unidade: 'kg' },
        { titulo: 'Percentual de gordura', atual: 26, objetivo: 22, unidade: '%' },
      ],
      treino: [
        { titulo: 'Agachamento livre', atual: 45, objetivo: 60, unidade: 'kg' },
        { titulo: 'Supino reto', atual: 28, objetivo: 35, unidade: 'kg' },
      ],
    },
    nutricao: {
      nutricionista: 'Dra. Patrícia Nogueira',
      mensagem: 'Camila, sua adesão ao plano está excelente! Mantenha a hidratação em dia e priorize a proteína no pós-treino. Ajustamos os carboidratos dos dias de treino de perna para dar mais energia. Qualquer dificuldade com as refeições, me avise.',
      macros: { calorias: 1850, proteina: 140, carboidrato: 165, gordura: 55 },
      refeicoes: [
        { nome: 'Café da manhã', horario: '07:00', itens: ['2 ovos mexidos', 'Pão integral (2 fatias)', 'Mamão com chia'] },
        { nome: 'Almoço', horario: '12:30', itens: ['Frango grelhado (150g)', 'Arroz integral (4 col.)', 'Feijão (2 col.)', 'Salada à vontade'] },
        { nome: 'Lanche da tarde', horario: '16:00', itens: ['Iogurte natural', 'Banana', 'Aveia (2 col.)'] },
        { nome: 'Jantar', horario: '19:30', itens: ['Tilápia assada (150g)', 'Batata doce (100g)', 'Brócolis no vapor'] },
      ],
    },
  },
  'bruno.s': {
    nome: 'Bruno Souza',
    senha: 'treino123',
    plano: 'Online',
    proximaAvaliacao: '12/08/2026',
    mensagemTreinador: 'Bruno, sua constância está ótima! Semana que vem vamos aumentar a carga do supino. Continue mandando os vídeos de execução pelo WhatsApp para eu corrigir a técnica. 💪',
    mesociclo: [
      {
        semana: 'Semana 1 (14–20 Jul)',
        atual: false,
        treinos: [
          { dia: 'Terça — Peito e Ombro', exercicios: 'Supino inclinado, desenvolvimento, elevação lateral — 4x10', status: 'concluido' },
          { dia: 'Quinta — Costas e Bíceps', exercicios: 'Barra fixa, remada curvada, rosca alternada — 4x10', status: 'concluido' },
          { dia: 'Sábado — Pernas e Core', exercicios: 'Agachamento livre, avanço, prancha — 4x10', status: 'concluido' },
        ],
      },
      {
        semana: 'Semana 2 (21–27 Jul)',
        atual: true,
        treinos: [
          { dia: 'Terça — Peito e Ombro', exercicios: 'Supino inclinado, desenvolvimento, elevação lateral — 4x10', status: 'concluido' },
          { dia: 'Quinta — Costas e Bíceps', exercicios: 'Barra fixa, remada curvada, rosca alternada — 4x10', status: 'concluido' },
          { dia: 'Sábado — Pernas e Core', exercicios: 'Agachamento livre, avanço, prancha — 4x10', status: 'pendente' },
        ],
      },
      {
        semana: 'Semana 3 (28 Jul–03 Ago)',
        atual: false,
        treinos: [
          { dia: 'Terça — Peito e Ombro', exercicios: 'Supino reto, arnold press, elevação frontal — 4x8', status: 'pendente' },
          { dia: 'Quinta — Costas e Bíceps', exercicios: 'Puxada frontal, remada unilateral, rosca direta — 4x8', status: 'pendente' },
          { dia: 'Sábado — Pernas e Core', exercicios: 'Leg press, cadeira extensora, abdominal — 4x8', status: 'pendente' },
        ],
      },
      {
        semana: 'Semana 4 (04–10 Ago)',
        atual: false,
        treinos: [
          { dia: 'Terça — Peito e Ombro', exercicios: 'Supino inclinado, desenvolvimento máquina, crucifixo inverso — 4x8', status: 'pendente' },
          { dia: 'Quinta — Costas e Bíceps', exercicios: 'Barra fixa, remada cavalinho, rosca scott — 4x8', status: 'pendente' },
          { dia: 'Sábado — Avaliação física', exercicios: 'Reavaliação de medidas e composição corporal', status: 'pendente' },
        ],
      },
    ],
    metas: {
      fisicas: [
        { titulo: 'Peso corporal', atual: 84, objetivo: 90, unidade: 'kg' },
        { titulo: 'Percentual de gordura', atual: 18, objetivo: 14, unidade: '%' },
      ],
      treino: [
        { titulo: 'Supino reto', atual: 70, objetivo: 90, unidade: 'kg' },
        { titulo: 'Barra fixa', atual: 8, objetivo: 15, unidade: 'reps' },
      ],
    },
    nutricao: {
      nutricionista: 'Dra. Patrícia Nogueira',
      mensagem: 'Bruno, seu superávit calórico está bem ajustado para o ganho de massa. Aumentamos um pouco o carboidrato nos dias de treino de peito e costas. Não esqueça da última refeição antes de dormir.',
      macros: { calorias: 3100, proteina: 190, carboidrato: 340, gordura: 90 },
      refeicoes: [
        { nome: 'Café da manhã', horario: '06:30', itens: ['4 ovos', 'Aveia com banana', 'Pasta de amendoim (1 col.)'] },
        { nome: 'Almoço', horario: '12:00', itens: ['Carne moída (200g)', 'Arroz branco (6 col.)', 'Feijão (3 col.)', 'Legumes refogados'] },
        { nome: 'Lanche pré-treino', horario: '17:00', itens: ['Whey protein', 'Pão francês', 'Banana'] },
        { nome: 'Jantar', horario: '20:00', itens: ['Frango grelhado (200g)', 'Batata doce (150g)', 'Salada com azeite'] },
        { nome: 'Ceia', horario: '22:30', itens: ['Cottage', 'Castanhas (1 punhado)'] },
      ],
    },
  },
};

function verificarLogin(usuario, senha) {
  const aluno = ALUNOS_DEMO[usuario];
  if (aluno && aluno.senha === senha) return aluno;
  return null;
}

function exigirLogin() {
  if (!sessionStorage.getItem('aluno_logado')) {
    window.location.href = 'login.html';
  }
}

function sair() {
  sessionStorage.removeItem('aluno_logado');
  window.location.href = 'login.html';
}

function alunoAtual() {
  return JSON.parse(sessionStorage.getItem('aluno_logado') || '{}');
}

function chaveProgresso(usuario) {
  return `progresso_${usuario}`;
}

function getProgresso(usuario) {
  return JSON.parse(localStorage.getItem(chaveProgresso(usuario)) || '{}');
}

function salvarProgresso(usuario, semanaIndex, diaIndex, dados) {
  const progresso = getProgresso(usuario);
  const chave = `${semanaIndex}-${diaIndex}`;
  progresso[chave] = { ...progresso[chave], ...dados };
  localStorage.setItem(chaveProgresso(usuario), JSON.stringify(progresso));
}

function mesocicloComProgresso(dados) {
  const progresso = getProgresso(dados.usuario);
  return (dados.mesociclo || []).map((semana, semanaIndex) => ({
    ...semana,
    treinos: semana.treinos.map((treino, diaIndex) => {
      const salvo = progresso[`${semanaIndex}-${diaIndex}`];
      return salvo ? { ...treino, status: salvo.concluido ? 'concluido' : 'pendente', comentario: salvo.comentario || '' } : treino;
    }),
  }));
}
