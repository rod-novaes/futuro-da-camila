/* === [CAPÍTULO] DADOS ESTRUTURAIS E BASE DE CONHECIMENTO === */

/* --- [Seção] Chaves de Persistência (localStorage) --- */
const STORAGE_KEYS = {
  LEGACY_COMPLETED: 'futuro_camila_completed_v1',
  COMPLETED_SUBTOPICS: 'futuro_camila_subtopics_v2',
  SIMULTANEOUS: 'futuro_camila_simultaneous_v1',
  TRAIL_FOCUS: 'futuro_camila_trail_focus_v1',
  THEME: 'futuro_camila_theme_v1',
  CELEBRATED_MILESTONES: 'futuro_camila_milestones_v1',
  CELEBRATED_EXAMS: 'futuro_camila_exams_v1',
  LAST_QUOTE: 'futuro_camila_last_quote_v1',
  LAST_AVATAR: 'futuro_camila_last_avatar_v1'
};

/* --- [Seção] Variações do Avatar da Camila --- */
const AVATAR_IMAGES = {
  celebration: 'images/avatar-celebration-2.jpeg',
  ok: 'images/avatar-ok.jpeg',
  coffee: 'images/avatar-coffee.jpeg',
  eureka: 'images/avatar-eureka.jpeg',
  glasses: 'images/avatar-glasses.jpeg',
  studying: 'images/avatar-studying.jpeg',
  studyingNotebook: 'images/avatar-studying-2.jpeg'
};

/* --- [Seção] Acervo de Frases Motivacionais --- */
const MOTIVATIONAL_QUOTES = {
  start: [
    'Todo grande resultado começa com o primeiro tópico marcado.',
    'A Camila do futuro está feliz por ver você começando hoje.',
    'Você não precisa estudar tudo hoje — basta dar o primeiro passo.',
    'Um assunto por vez constrói uma base sólida para qualquer prova.',
    'O começo é sempre o passo mais importante. Vamos lá, Camila!',
    'Não espere o dia perfeito: vinte minutos bem focados já contam muito.',
    'Seu ritmo é seu aliado. Comece pequeno, mas comece hoje.',
    'Cada matéria que hoje parece grande vai ficando leve passo a passo.',
    'Hoje é um ótimo dia para riscar os primeiros tópicos da sua lista.'
  ],
  mid: [
    'Constância no seu ritmo vale muito mais do que pressa.',
    'A Camila do futuro está orgulhosa de ver seu estudo de hoje.',
    'Cada tópico concluído hoje é uma dúvida a menos no dia da prova.',
    'Pequenos avanços diários somam uma preparação gigante.',
    'Estudar com organização transforma esforço em tranquilidade.',
    'O segredo está em continuar mesmo nos dias de passos curtos.',
    'Um tema dominado de cada vez já te coloca mais perto da aprovação.',
    'O que você aprende hoje fica guardado para todas as provas seguintes.',
    'Mesmo nos dias cansativos, um único tópico já mantém o hábito vivo.',
    'Você está construindo segurança questão por questão, aula por aula.',
    'Não se compare com ninguém — compare a Camila de hoje com a de ontem.',
    'Aprovação não nasce de milagre, nasce da soma dos seus estudos de hoje.',
    'Cada revisão e cada check marcado fortalecem a sua confiança.',
    'Respeite seu ritmo, faça sua parte hoje e deixe o tempo trabalhar a seu favor.',
    'Você está no caminho certo. Mais um passo dado com foco e clareza!'
  ],
  high: [
    'Você já construiu muita bagagem até aqui. Continue firme!',
    'A Camila do futuro está achando o máximo o que você está fazendo hoje.',
    'Olhe para o quanto já avançou — a reta final está cada vez mais próxima.',
    'A consistência que te trouxe até aqui vai te levar até a posse.',
    'Mais da metade já ficou para trás. Agora é lapidar e seguir em frente!',
    'Sua base já está ficando forte para encarar qualquer banca do DF.',
    'Falta bem menos do que quando você começou. Orgulhe-se do seu percurso!',
    'Cada tópico nesta fase vale ouro: você está fechando lacunas importantes.',
    'O esforço acumulado desses meses começa a virar tranquilidade na prova.',
    'Você já provou para si mesma que consegue manter o foco. Só mais um pouco!',
    'Chegar até aqui mostra o quanto você leva o seu futuro a sério.'
  ],
  done: [
    'Você completou toda a jornada planejada. Agora vamos manter a revisão afiada!',
    'A Camila do futuro viu tudo o que você fez até aqui! E está orgulhosa.',
    '100% concluído! Confie na base sólida que você construiu, Camila.',
    'Missão cumprida na trilha de estudo! Hora de lapidar com questões.',
    'Todo o conteúdo essencial foi vencido. Vá para as provas com confiança!',
    'Você fechou o plano inteiro! Que orgulho da sua dedicação até aqui.'
  ]
};

/* --- [Seção] Perfis de Foco da Trilha --- */
const TRAIL_FOCUS_PROFILES = {
  todos: {
    label: 'Todos',
    subjectIds: [
      'portugues',
      'redacao',
      'mat-basica',
      'rlm',
      'informatica',
      'administracao',
      'estatistica',
      'mat-financeira'
    ]
  },
  administrativa: {
    label: 'Área Administrativa',
    subjectIds: [
      'portugues',
      'redacao',
      'mat-basica',
      'rlm',
      'informatica',
      'administracao'
    ]
  },
  bancaria: {
    label: 'Área Bancária',
    subjectIds: [
      'portugues',
      'redacao',
      'mat-basica',
      'rlm',
      'informatica',
      'estatistica',
      'mat-financeira'
    ]
  }
};

/* --- [Seção] Paleta das 8 Matérias (Sanzo Wada — Claro / Escuro) --- */
const SUBJECT_COLORS = {
  'portugues': { light: '#B8293D', dark: '#F47285' },
  'redacao': { light: '#466E1B', dark: '#A3E635' },
  'mat-basica': { light: '#1D5FD6', dark: '#6FA8FF' },
  'mat-financeira': { light: '#0E7C7B', dark: '#4FD1C5' },
  'estatistica': { light: '#5E4AE3', dark: '#A799FF' },
  'rlm': { light: '#B4690E', dark: '#F6AD55' },
  'informatica': { light: '#0D7490', dark: '#4DD0E1' },
  'administracao': { light: '#A62B6B', dark: '#EC7CC0' }
};

/* --- [Seção] Metadados dos 10 Concursos Mapeados e Editais de Referência --- */
const CONCURSOS_LIST = [
  {
    id: 'bacen',
    name: 'BACEN',
    role: 'Técnico (Área 1)',
    status: 'autorizado',
    statusLabel: 'Autorizado (FGV)',
    vagas: '50 (DF)',
    ref: 'Edital 2013 (Cespe) • Novo concurso autorizado em 2026 com banca FGV contratada'
  },
  {
    id: 'ebserh',
    name: 'EBSERH',
    role: 'Assistente Administrativo',
    status: 'autorizado',
    statusLabel: 'Edital FGV',
    vagas: '5 a 20',
    ref: 'Edital nº 04/2024 (FGV) • Prova aplicada em março/2025'
  },
  {
    id: 'metro',
    name: 'Metrô-DF',
    role: 'Assistente Administrativo',
    status: 'autorizado',
    statusLabel: 'Autorizado',
    vagas: '20 a 40',
    ref: 'Edital 2013 (IADES) • Novo concurso autorizado em set/2026'
  },
  {
    id: 'ibram',
    name: 'IBRAM-DF',
    role: 'Técnico Ambiental',
    status: 'autorizado',
    statusLabel: 'Autorizado',
    vagas: '9 vagas',
    ref: 'Edital 2009 (Cespe) – Agente Administrativo • Autorizado em out/2026'
  },
  {
    id: 'bb',
    name: 'Banco do Brasil',
    role: 'Escriturário (Ag. Comercial)',
    status: 'previsto',
    statusLabel: 'Previsto',
    vagas: '30 a 70',
    ref: 'Edital nº 01/2022 (Cesgranrio) • Cargo Agente Comercial (prova em 2023)'
  },
  {
    id: 'caixa',
    name: 'Caixa',
    role: 'Técnico Bancário Novo',
    status: 'previsto',
    statusLabel: 'Previsto',
    vagas: '15 a 35',
    ref: 'Edital nº 01/2024 (Cesgranrio) • Polo DF'
  },
  {
    id: 'inss',
    name: 'INSS',
    role: 'Técnico do Seguro Social',
    status: 'previsto',
    statusLabel: 'Solicitado',
    vagas: '15 a 40',
    ref: 'Edital nº 01/2022 (Cebraspe)'
  },
  {
    id: 'prf',
    name: 'PRF Adm.',
    role: 'Agente Administrativo',
    status: 'previsto',
    statusLabel: 'Solicitado',
    vagas: '15 a 30',
    ref: 'Edital 2014 (Funcab)'
  },
  {
    id: 'ibge',
    name: 'IBGE',
    role: 'Téc. Inf. Geográficas e Estatísticas',
    status: 'previsto',
    statusLabel: 'Solicitado',
    vagas: '5 a 15',
    ref: 'CNU 2024 (Bloco 8 – Cesgranrio) & Edital Efetivo 2016 (FGV)'
  },
  {
    id: 'cnu',
    name: 'CNU (Nível Médio)',
    role: 'Nível Intermediário (Bloco 8/9)',
    status: 'previsto',
    statusLabel: 'Previsto',
    vagas: '120 a 300',
    ref: 'CNU 2024 (Bloco 8 – Cesgranrio) & CNU 2025 (Bloco 9 – FGV)'
  }
];

/* --- [Seção] Matriz Cruzada das 8 Matérias Auditadas --- */
const MATRIX_COLUMNS = [
  {
    subjectId: 'portugues',
    abbr: 'Port.',
    subject: 'Língua Portuguesa',
    map: {
      bacen: true, ebserh: true, metro: true, ibram: true, bb: true,
      caixa: true, inss: true, prf: true, ibge: true, cnu: true
    }
  },
  {
    subjectId: 'redacao',
    abbr: 'Red.',
    subject: 'Redação Oficial',
    map: {
      bacen: true, ebserh: false, metro: false, ibram: false, bb: false,
      caixa: true, inss: true, prf: true, ibge: false, cnu: false
    }
  },
  {
    subjectId: 'mat-basica',
    abbr: 'Mat.',
    subject: 'Matemática Básica',
    map: {
      bacen: true, ebserh: false, metro: true, ibram: false, bb: true,
      caixa: false, inss: false, prf: false, ibge: true, cnu: true
    }
  },
  {
    subjectId: 'rlm',
    abbr: 'RLM',
    subject: 'Raciocínio Lógico',
    map: {
      bacen: true, ebserh: false, metro: true, ibram: true, bb: true,
      caixa: false, inss: true, prf: true, ibge: false, cnu: false
    }
  },
  {
    subjectId: 'informatica',
    abbr: 'TI',
    subject: 'Informática e TI',
    map: {
      bacen: true, ebserh: true, metro: true, ibram: true, bb: true,
      caixa: true, inss: true, prf: true, ibge: false, cnu: false
    }
  },
  {
    subjectId: 'administracao',
    abbr: 'Adm.',
    subject: 'Administração e Gestão Pública',
    map: {
      bacen: true, ebserh: true, metro: true, ibram: true, bb: false,
      caixa: false, inss: false, prf: true, ibge: false, cnu: false
    }
  },
  {
    subjectId: 'estatistica',
    abbr: 'Est.',
    subject: 'Estatística e Probabilidade',
    map: {
      bacen: false, ebserh: false, metro: false, ibram: false, bb: false,
      caixa: true, inss: false, prf: false, ibge: true, cnu: true
    }
  },
  {
    subjectId: 'mat-financeira',
    abbr: 'Fin.',
    subject: 'Matemática Financeira',
    map: {
      bacen: false, ebserh: false, metro: false, ibram: false, bb: true,
      caixa: true, inss: false, prf: false, ibge: false, cnu: false
    }
  }
];

/* --- [Seção] Conteúdo Programático Unitário (79 Tópicos Alinhados ao Tec) --- */
const RAW_SUBJECTS_DATA = [
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    pillLabel: 'Português',
    icon: 'fa-solid fa-feather-pointed',
    priority: 1,
    incidenceLabel: 'Cai em 10 de 10 provas',
    topics: [
      {
        id: 'pt-01',
        order: 1,
        title: 'Ortografia Oficial',
        tecHint: 'Língua Portuguesa → Ortografia',
        youtubeQuery: 'ortografia oficial concurso aula completa',
        lessons: [
          {
            title: 'Álvaro Ferreira (1h22)',
            fullTitle: 'ORTOGRAFIA OFICIAL: As palavras MAIS COBRADAS em concurso público — Prof. Álvaro Ferreira',
            searchQuery: 'ORTOGRAFIA OFICIAL As palavras MAIS COBRADAS em concurso público Prof Álvaro Ferreira'
          },
          {
            title: 'Pedagogia p/ Conc. (59m)',
            fullTitle: 'Ortografia Oficial | Português do Zero para Concursos — Pedagogia para Concurso',
            searchQuery: 'Ortografia Oficial Português do Zero para Concursos Pedagogia para Concurso'
          }
        ],
        subtopics: [
          'Emprego das letras (S/Z, X/CH, G/J, S/SS/Ç/SC) e dígrafos',
          'Uso dos porquês (porque, por que, porquê, por quê)',
          'Emprego básico e obrigatório do hífen (Novo Acordo)',
          'Palavras homônimas e parônimas de prova (mas/mais, mal/mau, há/a)'
        ]
      },
      {
        id: 'pt-02',
        order: 2,
        title: 'Acentuação Gráfica',
        tecHint: 'Língua Portuguesa → Acentuação Gráfica',
        youtubeQuery: 'acentuação gráfica concurso aula completa',
        lessons: [
          {
            title: 'Álvaro Ferreira (1h05)',
            fullTitle: 'ACENTUAÇÃO para CONCURSO: como as bancas cobram + 11 questões — Prof. Álvaro Ferreira',
            searchQuery: 'ACENTUAÇÃO para CONCURSO como as bancas cobram 11 questões Prof Álvaro Ferreira'
          },
          {
            title: 'Elias Santana (58m)',
            fullTitle: 'Acentuação gráfica - aula completa — Prof. Elias Santana',
            searchQuery: 'Acentuação gráfica aula completa Elias Santana'
          }
        ],
        subtopics: [
          'Regras gerais: monossílabos tônicos, oxítonas, paroxítonas e proparoxítonas',
          'Acentuação dos hiatos e ditongos abertos (Novo Acordo)',
          'Acentos diferenciais vigentes (pôde/pode, pôr/por, tem/têm, vem/vêm)'
        ]
      },
      {
        id: 'pt-03',
        order: 3,
        title: 'Estrutura e Formação de Palavras',
        tecHint: 'Língua Portuguesa → Estrutura e Formação de Palavras',
        youtubeQuery: 'estrutura e formação de palavras concurso aula completa',
        lessons: [
          {
            title: 'Álvaro Ferreira (47m)',
            fullTitle: 'Formação de Palavras - Derivação e Composição — Prof. Álvaro Ferreira',
            searchQuery: 'Formação de Palavras Derivação e Composição Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Aulão (1h41)',
            fullTitle: 'Aulão IBGE 2025: Estrutura e formação de palavras — Prof. Álvaro Ferreira',
            searchQuery: 'Aulão IBGE 2025 Estrutura e formação de palavras Prof Álvaro Ferreira'
          },
          {
            title: 'Pota Concurseiro (1h43)',
            fullTitle: 'PROCESSOS DE FORMAÇÃO DE PALAVRAS (260) — Pota Concurseiro',
            searchQuery: 'PROCESSOS DE FORMAÇÃO DE PALAVRAS Pota Concurseiro'
          }
        ],
        subtopics: [
          'Elementos mórficos: radical, afixos (prefixos/sufixos), vogal temática e desinências',
          'Processos de derivação (prefixal, sufixal, parassintética, regressiva e imprópria)',
          'Processos de composição (justaposição e aglutinação) e hibridismo'
        ]
      },
      {
        id: 'pt-04',
        order: 4,
        title: 'Classes de Palavras (Morfologia Básica)',
        tecHint: 'Língua Portuguesa → Morfologia (Classes de Palavras)',
        youtubeQuery: 'classes de palavras morfologia concurso aula completa',
        lessons: [
          {
            title: 'Álvaro Ferreira (1h03)',
            fullTitle: 'MORFOLOGIA: CLASSES DE PALAVRAS (Para Concurso) — Prof. Álvaro Ferreira',
            searchQuery: 'MORFOLOGIA CLASSES DE PALAVRAS Para Concurso Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Questões (1h07)',
            fullTitle: 'MORFOLOGIA: você consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'MORFOLOGIA você consegue acertar essas 10 questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Preposição (1h21)',
            fullTitle: 'PREPOSIÇÃO para CONCURSO: O que as bancas mais cobram! — Prof. Álvaro Ferreira',
            searchQuery: 'PREPOSIÇÃO para CONCURSO O que as bancas mais cobram Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Substantivos, adjetivos, artigos e numerais (identificação e flexão)',
          'Advérbios e locuções adverbiais (tempo, modo, lugar, intensidade)',
          'Preposições essenciais e acidentais e seus valores semânticos',
          'Conjunções coordenativas e subordinativas (classificação e sentido)'
        ]
      },
      {
        id: 'pt-05',
        order: 5,
        title: 'Verbos: Tempos, Modos, Correlação e Vozes',
        tecHint: 'Língua Portuguesa → Verbos (Tempos, Modos e Vozes Verbais)',
        youtubeQuery: 'verbos tempos modos e vozes verbais concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Tempos/Modos (1h06)',
            fullTitle: 'TEMPOS E MODOS VERBAIS: consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'TEMPOS E MODOS VERBAIS consegue acertar essas 10 questões Prof Álvaro Ferreira'
          },
          {
            title: 'Pedagogia: Vozes (1h27)',
            fullTitle: 'Vozes Verbais e Funções do SE | Português do Zero para Concursos',
            searchQuery: 'Vozes Verbais e Funções do SE Português do Zero para Concursos'
          },
          {
            title: 'Álvaro: Transitividade (1h16)',
            fullTitle: 'Verbos transitivos e intransitivos: chega de confusão! — Prof. Álvaro Ferreira',
            searchQuery: 'Verbos transitivos e intransitivos chega de confusão Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Tempos e modos verbais (indicativo, subjuntivo e imperativo)',
          'Correlação entre tempos e modos verbais',
          'Vozes verbais (ativa, passiva analítica, passiva sintética e reflexiva) e transposição'
        ]
      },
      {
        id: 'pt-06',
        order: 6,
        title: 'Pronomes: Pessoais, Demonstrativos e Relativos',
        tecHint: 'Língua Portuguesa → Pronomes (Pessoais, Demonstrativos e Relativos)',
        youtubeQuery: 'pronomes pessoais demonstrativos e relativos concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Aulão Pronomes',
            fullTitle: 'Aulão de PRONOMES para concurso público - Teoria e questões — Prof. Álvaro Ferreira',
            searchQuery: 'Aulão de PRONOMES para concurso público Teoria e questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Relativos (1h10)',
            fullTitle: 'Função Sintática do Pronome Relativo | Português para concursos — Prof. Álvaro Ferreira',
            searchQuery: 'Função Sintática do Pronome Relativo Português para concursos Prof Álvaro Ferreira'
          },
          {
            title: 'Elias: Demonstrativos (1h25)',
            fullTitle: 'Pronomes demonstrativos, como usar? — Prof. Elias Santana',
            searchQuery: 'Pronomes demonstrativos como usar Elias Santana Gran'
          }
        ],
        subtopics: [
          'Pronomes pessoais retos, oblíquos e de tratamento',
          'Pronomes demonstrativos (este, esse, aquele) no espaço, tempo e texto',
          'Pronomes relativos (que, quem, cujo, onde, o qual) e retomada referencial'
        ]
      },
      {
        id: 'pt-07',
        order: 7,
        title: 'Funções do "QUE" e do "SE"',
        tecHint: 'Língua Portuguesa → Funções Morfossintáticas de "que" e "se"',
        youtubeQuery: 'funções do que e do se concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Palavra QUE (42m)',
            fullTitle: 'Funções da palavra "QUE" — Prof. Álvaro Ferreira',
            searchQuery: 'Funções da palavra QUE Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Partícula SE (53m)',
            fullTitle: 'Funções da PARTÍCULA "SE" (para concurso público) — Prof. Álvaro Ferreira',
            searchQuery: 'Funções da PARTÍCULA SE para concurso público Prof Álvaro Ferreira'
          },
          {
            title: 'Elias: Funções do SE (1h43)',
            fullTitle: 'Partícula apassivadora ou índice de indeterminação? Funções do SE — Elias Santana',
            searchQuery: 'Partícula apassivadora ou índice de indeterminação do sujeito Elias Santana'
          }
        ],
        subtopics: [
          'Palavra "que": pronome relativo vs. conjunção integrante vs. advérbio/partícula expletiva',
          'Palavra "se": partícula apassivadora vs. índice de indeterminação do sujeito',
          'Palavra "se" como pronome reflexivo, parte integrante do verbo e conjunção'
        ]
      },
      {
        id: 'pt-08',
        order: 8,
        title: 'Sintaxe da Oração: Termos da Oração',
        tecHint: 'Língua Portuguesa → Análise Sintática (Termos da Oração)',
        youtubeQuery: 'termos da oração análise sintática concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Do Zero (2h13)',
            fullTitle: 'ANÁLISE SINTÁTICA para CONCURSO: Entenda a oração (do zero) — Prof. Álvaro Ferreira',
            searchQuery: 'ANÁLISE SINTÁTICA para CONCURSO Entenda a oração do zero Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Questões (1h07)',
            fullTitle: 'SINTAXE DA ORAÇÃO: você consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'SINTAXE DA ORAÇÃO você consegue acertar essas 10 questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: CN vs. AA (59m)',
            fullTitle: 'Como diferenciar COMPLEMENTO NOMINAL do ADJUNTO ADNOMINAL? — Prof. Álvaro Ferreira',
            searchQuery: 'Como diferenciar COMPLEMENTO NOMINAL do ADJUNTO ADNOMINAL Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Sujeito (simples, composto, oculto, indeterminado e oração sem sujeito) e predicado',
          'Predicação verbal e transitividade (VTD, VTI, VTDI, VI e VL)',
          'Objeto direto, objeto indireto, complemento nominal e agente da passiva',
          'Adjunto adnominal, adjunto adverbial, aposto e vocativo'
        ]
      },
      {
        id: 'pt-09',
        order: 9,
        title: 'Período Composto: Orações Coordenadas',
        tecHint: 'Língua Portuguesa → Período Composto (Orações Coordenadas)',
        youtubeQuery: 'orações coordenadas concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Coordenadas (55m)',
            fullTitle: 'CONJUNÇÕES COORDENATIVAS - Domine a teoria e as questões — Prof. Álvaro Ferreira',
            searchQuery: 'CONJUNÇÕES COORDENATIVAS Domine a teoria e as questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Resumão (1h19)',
            fullTitle: 'Orações COORDENADAS e SUBORDINADAS - Resumão para CONCURSO — Prof. Álvaro Ferreira',
            searchQuery: 'Orações COORDENADAS e SUBORDINADAS Resumão para CONCURSO Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Diferença entre coordenação assindética e sindética',
          'Orações coordenadas aditivas, adversativas e alternativas',
          'Orações coordenadas conclusivas e explicativas e troca de conectivos'
        ]
      },
      {
        id: 'pt-10',
        order: 10,
        title: 'Período Composto: Orações Subordinadas',
        tecHint: 'Língua Portuguesa → Período Composto (Orações Subordinadas)',
        youtubeQuery: 'orações subordinadas substantivas adjetivas e adverbiais concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Subordinadas (1h20)',
            fullTitle: 'ORAÇÕES SUBORDINADAS para CONCURSO: Muito fácil de entender — Prof. Álvaro Ferreira',
            searchQuery: 'ORAÇÕES SUBORDINADAS para CONCURSO Muito fácil de entender Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Substantivas (46m)',
            fullTitle: 'Orações subordinadas substantivas - Entenda e acerte questões! — Prof. Álvaro Ferreira',
            searchQuery: 'Orações subordinadas substantivas Entenda e acerte questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Adverbiais (1h05)',
            fullTitle: 'CONJUNÇÕES SUBORDINATIVAS ADVERBIAIS - Resumão — Prof. Álvaro Ferreira',
            searchQuery: 'CONJUNÇÕES SUBORDINATIVAS ADVERBIAIS Resumão Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Orações subordinadas substantivas (subjetiva, objetiva, completiva nominal, predicativa)',
          'Orações subordinadas adjetivas (restritivas vs. explicativas — sentido e vírgula)',
          'Orações subordinadas adverbiais (causa, concessão, condição, consequência, tempo, fim e proporção)'
        ]
      },
      {
        id: 'pt-11',
        order: 11,
        title: 'Pontuação',
        tecHint: 'Língua Portuguesa → Pontuação',
        youtubeQuery: 'pontuação vírgula concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Pontuação',
            fullTitle: 'Aulão completo para Concurso Público! - PONTUAÇÃO — Prof. Álvaro Ferreira',
            searchQuery: 'Aulão completo para Concurso Público PONTUAÇÃO Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Vírgula (1h15)',
            fullTitle: 'VÍRGULA para CONCURSO: aprenda em 1 vídeo + questões — Prof. Álvaro Ferreira',
            searchQuery: 'VÍRGULA para CONCURSO aprenda em 1 vídeo questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Questões (59m)',
            fullTitle: 'VÍRGULA: você consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'VÍRGULA você consegue acertar essas 10 questões Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Casos obrigatórios da vírgula (termos deslocados, intercalados, aposto e orações)',
          'Casos proibidos da vírgula (entre sujeito e verbo, entre verbo e complemento)',
          'Uso de ponto e vírgula, dois-pontos, travessão e aspas'
        ]
      },
      {
        id: 'pt-12',
        order: 12,
        title: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)',
        tecHint: 'Língua Portuguesa → Colocação Pronominal',
        youtubeQuery: 'colocação pronominal próclise mesóclise ênclise concurso aula completa',
        lessons: [
          {
            title: 'Álvaro Ferreira (1h17)',
            fullTitle: 'COLOCAÇÃO PRONOMINAL: Como as bancas de concurso cobram — Prof. Álvaro Ferreira',
            searchQuery: 'COLOCAÇÃO PRONOMINAL Como as bancas de concurso cobram Prof Álvaro Ferreira'
          },
          {
            title: 'Elias Santana (57m)',
            fullTitle: 'TJSP | Colocação pronominal e crase — Prof. Elias Santana',
            searchQuery: 'Colocação pronominal e crase Elias Santana Gran'
          }
        ],
        subtopics: [
          'Palavras atrativas que exigem próclise',
          'Regras e proibições da ênclise e da mesóclise',
          'Colocação pronominal em locuções verbais'
        ]
      },
      {
        id: 'pt-13',
        order: 13,
        title: 'Concordância Verbal e Nominal',
        tecHint: 'Língua Portuguesa → Concordância (Verbal e Nominal)',
        youtubeQuery: 'concordância verbal e nominal concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Completa (2h19)',
            fullTitle: 'Você ainda erra CONCORDÂNCIA VERBAL e NOMINAL? — Prof. Álvaro Ferreira',
            searchQuery: 'Você ainda erra CONCORDÂNCIA VERBAL e NOMINAL Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Verbal (1h01)',
            fullTitle: 'Teste de CONCORDÂNCIA VERBAL para concurso — Prof. Álvaro Ferreira',
            searchQuery: 'Teste de CONCORDÂNCIA VERBAL para concurso Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Nominal (45m)',
            fullTitle: 'CONCORDÂNCIA NOMINAL - Teoria e Questões para Concurso — Prof. Álvaro Ferreira',
            searchQuery: 'CONCORDÂNCIA NOMINAL Teoria e Questões para Concurso Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Concordância verbal: regra geral, sujeito posposto e composto',
          'Concordância com partitivos, porcentagens e pronomes "que" / "quem"',
          'Verbos impessoais (haver, fazer) e partícula apassivadora "se"',
          'Concordância nominal (anexo, incluso, meio, bastante, alerta, menos)'
        ]
      },
      {
        id: 'pt-14',
        order: 14,
        title: 'Regência Verbal e Nominal',
        tecHint: 'Língua Portuguesa → Regência Verbal e Nominal',
        youtubeQuery: 'regência verbal e nominal concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Teoria (1h27)',
            fullTitle: 'Regência Verbal e Nominal - Aprenda a teoria e acerte as questões! — Prof. Álvaro Ferreira',
            searchQuery: 'Regência Verbal e Nominal Aprenda a teoria e acerte as questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Revisão (1h15)',
            fullTitle: 'Revisão de REGÊNCIA VERBAL e NOMINAL para concurso público — Prof. Álvaro Ferreira',
            searchQuery: 'Revisão de REGÊNCIA VERBAL e NOMINAL para concurso público Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Questões (1h05)',
            fullTitle: 'REGÊNCIA: você consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'REGÊNCIA você consegue acertar essas 10 questões Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Regência dos principais verbos de prova (assistir, aspirar, visar, implicar, obedecer, preferir, chegar)',
          'Regência nominal (preposições exigidas por nomes)',
          'Emprego da preposição antes de pronomes relativos'
        ]
      },
      {
        id: 'pt-15',
        order: 15,
        title: 'Emprego da Crase',
        tecHint: 'Língua Portuguesa → Crase',
        youtubeQuery: 'crase concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: 3 Regras (1h09)',
            fullTitle: 'CRASE para CONCURSO - Resumido em 3 regras essenciais — Prof. Álvaro Ferreira',
            searchQuery: 'CRASE para CONCURSO Resumido em 3 regras essenciais Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Questões (48m)',
            fullTitle: 'CRASE: você consegue acertar essas 10 questões? — Prof. Álvaro Ferreira',
            searchQuery: 'CRASE você consegue acertar essas 10 questões Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Simulado (50m)',
            fullTitle: 'Simulado CRASE para CONCURSO - Quantas você acerta? — Prof. Álvaro Ferreira',
            searchQuery: 'Simulado CRASE para CONCURSO Quantas você acerta Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Regra geral da crase e casos proibidos (masculino, verbo, pronome indefinido)',
          'Crase facultativa (antes de pronome possessivo, nome próprio feminino e "até a")',
          'Casos especiais: locuções femininas, horas exatas, "à moda de" e nomes de lugar'
        ]
      },
      {
        id: 'pt-16',
        order: 16,
        title: 'Interpretação de Textos, Tipologias e Figuras de Linguagem',
        tecHint: 'Língua Portuguesa → Interpretação de Textos / Tipologias Textuais / Figuras de Linguagem',
        youtubeQuery: 'interpretação de textos tipologias textuais concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Interpretação (58m)',
            fullTitle: 'Acerte as questões de INTERPRETAÇÃO DE TEXTO com estes 4 passos — Prof. Álvaro Ferreira',
            searchQuery: 'Acerte as questões de INTERPRETAÇÃO DE TEXTO com estes 4 passos Prof Álvaro Ferreira'
          },
          {
            title: 'Álvaro: Tipos de Texto (1h08)',
            fullTitle: 'TIPOS DE TEXTOS - Português para concurso público — Prof. Álvaro Ferreira',
            searchQuery: 'TIPOS DE TEXTOS Português para concurso público Prof Álvaro Ferreira'
          },
          {
            title: 'Pota: Figuras (49m)',
            fullTitle: 'FIGURAS DE LINGUAGEM (140) — Pota Concurseiro',
            searchQuery: 'FIGURAS DE LINGUAGEM Pota Concurseiro'
          }
        ],
        subtopics: [
          'Compreensão literal vs. interpretação (inferência, pressupostos e subentendidos)',
          'Tipologias textuais (narrativo, descritivo, dissertativo, injuntivo) e gêneros',
          'Significação contextual (denotação, conotação, polissemia) e figuras de linguagem'
        ]
      },
      {
        id: 'pt-17',
        order: 17,
        title: 'Coesão, Coerência e Reescritura de Frases',
        tecHint: 'Língua Portuguesa → Coesão e Coerência / Reescritura de Frases',
        youtubeQuery: 'coesão coerência e reescritura de frases concurso aula completa',
        lessons: [
          {
            title: 'Álvaro: Reescritura (1h17)',
            fullTitle: 'REESCRITURA DE TEXTOS: não existe aula disso (12 questões) — Prof. Álvaro Ferreira',
            searchQuery: 'REESCRITURA DE TEXTOS não existe aula disso Prof Álvaro Ferreira'
          },
          {
            title: 'Grasiela Cabral (2h00)',
            fullTitle: 'LIVE #158 – REESCRITURA DE FRASES - TODAS AS BANCAS — Prof. Grasiela Cabral',
            searchQuery: 'REESCRITURA DE FRASES TODAS AS BANCAS Grasiela Cabral'
          }
        ],
        subtopics: [
          'Mecanismos de coesão referencial (anáfora, catáfora, elipse) e sequencial',
          'Coerência textual e substituição de conectivos',
          'Reescritura de frases e parágrafos mantendo o sentido original e a correção gramatical'
        ]
      }
    ]
  },
  {
    id: 'redacao',
    name: 'Redação Oficial',
    shortName: 'Redação Oficial',
    pillLabel: 'Redação',
    icon: 'fa-solid fa-file-signature',
    priority: 2,
    incidenceLabel: 'Cai em 4 de 10 provas',
    topics: [
      {
        id: 'ro-01',
        order: 1,
        title: 'Definição, Princípios e Atributos da Redação Oficial',
        tecHint: 'Redação Oficial → Definição e Atributos da Redação Oficial',
        youtubeQuery: 'redação oficial princípios e atributos manual presidência concurso aula',
        lessons: [
          {
            title: 'Álvaro Ferreira (53m)',
            fullTitle: 'REDAÇÃO OFICIAL - Vai cair no concurso dos Correios 2024 (e em outros também!) — Prof. Álvaro Ferreira',
            searchQuery: 'REDAÇÃO OFICIAL Vai cair no concurso dos Correios 2024 Prof Álvaro Ferreira'
          },
          {
            title: 'JUS POLIS: Aula 1 (50m)',
            fullTitle: 'AULA 1 - REDAÇÃO OFICIAL PARA CONCURSOS - Manual de Redação da Presidência da República — JUS POLIS',
            searchQuery: 'AULA 1 REDAÇÃO OFICIAL PARA CONCURSOS Manual de Redação da Presidência JUS POLIS'
          },
          {
            title: 'Marcello Giulian (46m)',
            fullTitle: 'Redação Oficial - atributos e características — Prof. Marcello Giulian',
            searchQuery: 'Redação Oficial atributos e características Prof Marcello Giulian'
          }
        ],
        subtopics: [
          'Finalidade do texto oficial e o papel do Estado como remetente',
          'Atributos fundamentais: clareza, precisão, objetividade, concisão e coesão',
          'Impessoalidade, formalidade, padronização e uso da norma culta'
        ]
      },
      {
        id: 'ro-02',
        order: 2,
        title: 'Pronomes de Tratamento, Vocativos e Fechos',
        tecHint: 'Redação Oficial → Pronomes de Tratamento (Redação oficial)',
        youtubeQuery: 'pronomes de tratamento vocativos fechos redação oficial concurso aula',
        lessons: [
          {
            title: 'JUS POLIS: Tratamento (52m)',
            fullTitle: 'AULA 3 - REDAÇÃO OFICIAL PARA CONCURSOS - PRONOMES DE TRATAMENTO — JUS POLIS',
            searchQuery: 'REDAÇÃO OFICIAL PARA CONCURSOS PRONOMES DE TRATAMENTO JUS POLIS'
          },
          {
            title: 'Álvaro Ferreira (53m)',
            fullTitle: 'REDAÇÃO OFICIAL - Vai cair no concurso dos Correios 2024 — Prof. Álvaro Ferreira',
            searchQuery: 'REDAÇÃO OFICIAL Vai cair no concurso dos Correios 2024 Prof Álvaro Ferreira'
          }
        ],
        subtopics: [
          'Emprego de Vossa Excelência e Vossa Senhoria (concordância na 3ª pessoa e gênero)',
          'Uso correto de vocativos (Excelentíssimo Senhor, Senhor + cargo)',
          'Fechos oficiais obrigatórios: "Respeitosamente" (superior) e "Atenciosamente" (igual ou inferior)'
        ]
      },
      {
        id: 'ro-03',
        order: 3,
        title: 'Padrão Ofício, Tipos de Documentos e Correio Eletrônico',
        tecHint: 'Redação Oficial → Padrão Ofício / Tipos de Documentos / Correio Eletrônico (Redação Oficial)',
        youtubeQuery: 'padrão ofício tipos de documentos redação oficial concurso aula',
        lessons: [
          {
            title: 'Qconcursos (53m)',
            fullTitle: 'Redação Oficial - Formatos e Tipos de Documentos Oficiais — Qconcursos',
            searchQuery: 'Redação Oficial Formatos e Tipos de Documentos Oficiais Qconcursos'
          },
          {
            title: 'Grasiela Cabral (1h10)',
            fullTitle: 'LIVE #57 - AULÃO DE REDAÇÃO OFICIAL - QUESTÕES — Prof. Grasiela Cabral',
            searchQuery: 'LIVE 57 AULÃO DE REDAÇÃO OFICIAL QUESTÕES Grasiela Cabral'
          },
          {
            title: 'Eliseu Souza (1h10)',
            fullTitle: 'Correspondência oficial (conforme Manual de Redação da Presidência) — Eliseu Souza',
            searchQuery: 'Correspondência oficial Manual de Redação da Presidência Eliseu Souza'
          }
        ],
        subtopics: [
          'Unificação no Padrão Ofício (extinção formal de memorando e aviso no Manual vigente)',
          'Partes obrigatórias do Ofício: cabeçalho, identificação do expediente, local/data, endereçamento, assunto, texto, fecho e assinatura',
          'Regras para correio eletrônico (e-mail oficial), atas, exposições de motivos e mensagens'
        ]
      }
    ]
  },
  {
    id: 'mat-basica',
    name: 'Matemática Básica',
    shortName: 'Mat. Básica',
    pillLabel: 'Mat. Básica',
    icon: 'fa-solid fa-calculator',
    priority: 3,
    incidenceLabel: 'Cai em 5 de 10 provas',
    topics: [
      {
        id: 'mb-01',
        order: 1,
        title: 'Operações Fundamentais, Frações e Decimais',
        tecHint: 'Matemática → Operações Fundamentais / Frações e Números Decimais',
        youtubeQuery: 'operações fundamentais frações decimais concurso aula completa',
        lessons: [
          {
            title: 'Felippe: Frações (1h42)',
            fullTitle: 'Segundou da Matemática: Aprenda Frações Fácil e Rápido para Concursos! — Prof. Felippe Loureiro',
            searchQuery: 'Segundou da Matemática Aprenda Frações Fácil e Rápido para Concursos Felippe Loureiro'
          },
          {
            title: 'Prep: Expressões (59m)',
            fullTitle: 'Matemática para Concursos - Aula de Expressões Numéricas — Prep Concursos',
            searchQuery: 'Matemática para Concursos Aula de Expressões Numéricas Prep Concursos'
          },
          {
            title: 'Prep: Decimais (42m)',
            fullTitle: 'Matemática Básica Para Concursos: Aula Divisão com Números Decimais — Prep Concursos',
            searchQuery: 'Matemática Básica Para Concursos Aula Divisão com Números Decimais Prep Concursos'
          }
        ],
        subtopics: [
          'Operações com números inteiros e expressões numéricas',
          'Operações com frações e números decimais',
          'Potenciação e radiciação básica'
        ]
      },
      {
        id: 'mb-02',
        order: 2,
        title: 'Divisibilidade, MMC e MDC',
        tecHint: 'Matemática → Teoria dos Números (Divisibilidade, MMC e MDC)',
        youtubeQuery: 'divisibilidade mmc e mdc concurso aula completa',
        lessons: [
          {
            title: 'Felippe Loureiro (1h00)',
            fullTitle: 'Matemática Básica para Concursos: Domine MDC e MMC de Uma Vez por Todas! — Prof. Felippe Loureiro',
            searchQuery: 'Matemática Básica para Concursos Domine MDC e MMC de Uma Vez por Todas Felippe Loureiro'
          },
          {
            title: 'Estratégia: Do Zero',
            fullTitle: 'Divisibilidade, MMC e MDC - Matemática Do Zero — Estratégia',
            searchQuery: 'Divisibilidade MMC e MDC Matemática Do Zero Estratégia'
          },
          {
            title: 'Meu Preparatório: Questões',
            fullTitle: 'MATEMÁTICA PARA CONCURSOS – MMC E MDC — Prof. Lucas Morais',
            searchQuery: 'MATEMÁTICA PARA CONCURSOS MMC E MDC Lucas Morais Meu Preparatório'
          }
        ],
        subtopics: [
          'Critérios de divisibilidade e números primos',
          'Decomposição em fatores primos e cálculo de divisores',
          'Problemas de prova envolvendo MMC e MDC'
        ]
      },
      {
        id: 'mb-03',
        order: 3,
        title: 'Sistemas de Unidades e Medidas',
        tecHint: 'Matemática → Sistemas de Unidades e Medidas',
        youtubeQuery: 'sistemas de medidas conversão de unidades concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos: IBGE (1h15)',
            fullTitle: 'Matemática do zero para o IBGE — Prep Concursos',
            searchQuery: 'Matemática do zero para o IBGE Prep Concursos'
          },
          {
            title: 'Focus Concursos',
            fullTitle: 'SISTEMA DE MEDIDAS | MATEMÁTICA | FOCUS CONCURSOS',
            searchQuery: 'SISTEMA DE MEDIDAS MATEMÁTICA FOCUS CONCURSOS'
          }
        ],
        subtopics: [
          'Unidades de comprimento (km, m, cm) e massa (kg, g, mg)',
          'Unidades de área (m², cm², hectares) e volume (m³, dm³, cm³)',
          'Relação volume × capacidade (1 dm³ = 1 L; 1 m³ = 1.000 L) e medidas de tempo'
        ]
      },
      {
        id: 'mb-04',
        order: 4,
        title: 'Razão, Proporção e Divisão Proporcional',
        tecHint: 'Matemática → Razão e Proporção',
        youtubeQuery: 'razão e proporção divisão proporcional concurso aula completa',
        lessons: [
          {
            title: 'Mat. Pra Passar (56m)',
            fullTitle: 'Como Gabaritar Razão e Proporção — Matemática Pra Passar',
            searchQuery: 'Como Gabaritar Razão e Proporção Matemática Pra Passar'
          },
          {
            title: 'Felippe: Macete K (39m)',
            fullTitle: 'Razão e Proporção Para Concursos: Aprenda o Macete do K Passo a Passo! — Prof. Felippe Loureiro',
            searchQuery: 'Razão e Proporção Para Concursos Aprenda o Macete do K Passo a Passo Felippe Loureiro'
          },
          {
            title: 'André Arruda (Gran)',
            fullTitle: 'Curso Gratuito | Razão, Proporção, Divisão Proporcional e Regra de Três — Prof. André Arruda',
            searchQuery: 'Curso Gratuito Razão Proporção Divisão Proporcional e Regra de Três André Arruda Gran'
          }
        ],
        subtopics: [
          'Conceito de razão, escalas e propriedades das proporções',
          'Grandezas diretamente e inversamente proporcionais',
          'Divisão em partes diretamente e inversamente proporcionais'
        ]
      },
      {
        id: 'mb-05',
        order: 5,
        title: 'Regra de Três Simples e Composta',
        tecHint: 'Matemática → Regra de Três (Simples e Composta)',
        youtubeQuery: 'regra de três simples e composta concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos (1h06)',
            fullTitle: 'Matemática para Concursos - Aula Regra de Três — Prep Concursos',
            searchQuery: 'Matemática para Concursos Aula Regra de Três Prep Concursos'
          },
          {
            title: 'Felippe Loureiro (53m)',
            fullTitle: 'Regra de Três — Prof. Felippe Loureiro & Prep Concursos',
            searchQuery: 'Regra de Três Felippe Loureiro Prep Concursos'
          },
          {
            title: 'AlfaCon: Leandro',
            fullTitle: 'REGRA DE TRÊS (Simples e Composta) com Leandro de Souza — AlfaCon',
            searchQuery: 'REGRA DE TRÊS Simples e Composta Leandro de Souza AlfaCon'
          }
        ],
        subtopics: [
          'Regra de três simples direta e inversa',
          'Regra de três composta (identificação das grandezas e montagem prática)',
          'Resolução de problemas contextualizados de prova'
        ]
      },
      {
        id: 'mb-06',
        order: 6,
        title: 'Porcentagem e Variação Percentual',
        tecHint: 'Matemática → Porcentagem',
        youtubeQuery: 'porcentagem concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos (43m)',
            fullTitle: 'Porcentagem: O Assunto Mais Cobrado pelas Principais Bancas — Prep Concursos',
            searchQuery: 'Porcentagem O Assunto Mais Cobrado pelas Principais Bancas Prep Concursos'
          },
          {
            title: 'Fernando Cardoso',
            fullTitle: 'Aula Completa de Porcentagem Para Concursos Públicos — Prof. Fernando Cardoso',
            searchQuery: 'Aula Completa de Porcentagem Para Concursos Públicos Fernando Cardoso'
          },
          {
            title: 'Toninho Vespoli',
            fullTitle: 'Tudo sobre Porcentagem para Concursos — Prof. Toninho Vespoli',
            searchQuery: 'Tudo sobre Porcentagem para Concursos Conta com o Toninho'
          }
        ],
        subtopics: [
          'Representação percentual, fracionária e decimal',
          'Fatores multiplicativos de aumento e redução',
          'Aumentos e descontos sucessivos; custo, venda e lucro'
        ]
      },
      {
        id: 'mb-07',
        order: 7,
        title: 'Equações do 1º Grau, Inequações e Sistemas Lineares',
        tecHint: 'Matemática → Equações de 1º Grau / Sistemas Lineares',
        youtubeQuery: 'equação do 1 grau e sistemas lineares concurso aula completa',
        lessons: [
          {
            title: 'Prep: Eq. 1º Grau (57m)',
            fullTitle: 'Matemática para Concursos - Aula de Equações de 1º Grau e Problemas — Prep Concursos',
            searchQuery: 'Matemática para Concursos Aula de Equações de 1 Grau e Problemas Prep Concursos'
          },
          {
            title: 'Pedro Assaad: Sistemas (2h12)',
            fullTitle: '[NUNCA MAIS ERRE] Aprenda SISTEMAS de uma vez por todas — Pedro Assaad',
            searchQuery: 'NUNCA MAIS ERRE Aprenda SISTEMAS de uma vez por todas Pedro Assaad'
          },
          {
            title: 'Felippe: Sistemas',
            fullTitle: 'Como Acertar Sistemas de Equação do 1º Grau em Concursos — Prof. Felippe Loureiro',
            searchQuery: 'Como Acertar Sistemas de Equação do 1 grau em Concursos Felippe Loureiro'
          }
        ],
        subtopics: [
          'Tradução de enunciados para linguagem algébrica e equações do 1º grau',
          'Sistemas de equações lineares (adição e substituição)',
          'Noções básicas de inequações do 1º grau'
        ]
      },
      {
        id: 'mb-08',
        order: 8,
        title: 'Equações do 2º Grau (Bhaskara, Soma e Produto)',
        tecHint: 'Matemática → Equações de 2º Grau',
        youtubeQuery: 'equação do 2 grau bhaskara soma e produto concurso aula completa',
        lessons: [
          {
            title: 'Ferretto: Parte 1',
            fullTitle: 'EQUAÇÃO DO 2º GRAU (Parte 1): Bhaskara e Soma e Produto | Aula 16 — Prof. Ferretto',
            searchQuery: 'EQUAÇÃO DO 2 GRAU Parte 1 Bhaskara e Soma e Produto Professor Ferretto'
          },
          {
            title: 'Ferretto: Parte 2',
            fullTitle: 'EQUAÇÃO DO 2º GRAU (Parte 2): Bhaskara e Soma e Produto | Aula 17 — Prof. Ferretto',
            searchQuery: 'EQUAÇÃO DO 2 GRAU Parte 2 Bhaskara e Soma e Produto Professor Ferretto'
          }
        ],
        subtopics: [
          'Equações completas e incompletas do 2º grau',
          'Fórmula de Bhaskara e análise do discriminante (Delta)',
          'Soma e produto das raízes e problemas aplicados'
        ]
      },
      {
        id: 'mb-09',
        order: 9,
        title: 'Matrizes e Determinantes',
        tecHint: 'Matemática → Matrizes e Determinantes',
        youtubeQuery: 'matrizes e determinantes concurso aula completa',
        lessons: [
          {
            title: 'Rogério Rodrigues (1h01)',
            fullTitle: 'Matemática para o concurso do Banco do Brasil: matrizes e determinantes — Prof. Rogério Rodrigues',
            searchQuery: 'Matemática para o concurso do Banco do Brasil matrizes e determinantes Rogério Rodrigues'
          },
          {
            title: 'Qconcursos: Cesgranrio',
            fullTitle: 'Banco do Brasil 2025 - Aula de Matemática: Matrizes e Determinantes - Questões Cesgranrio — Qconcursos',
            searchQuery: 'Banco do Brasil Matrizes e Determinantes Questões Cesgranrio Qconcursos'
          },
          {
            title: 'Focus: Harisson',
            fullTitle: 'Matrizes e Determinantes | Teoria Completa + Questões Comentadas — Focus Concursos',
            searchQuery: 'Matrizes e Determinantes Teoria Completa Questões Comentadas Focus Concursos'
          }
        ],
        subtopics: [
          'Representação, tipos especiais (identidade, transposta) e operações com matrizes',
          'Multiplicação de matrizes e matriz inversa básica',
          'Cálculo de determinantes (2×2 e 3×3 pela Regra de Sarrus)'
        ]
      },
      {
        id: 'mb-10',
        order: 10,
        title: 'Função Afim (1º Grau)',
        tecHint: 'Matemática → Função de 1º Grau (Afim)',
        youtubeQuery: 'função do 1 grau função afim concurso aula completa',
        lessons: [
          {
            title: 'Pedro Assaad: Completa',
            fullTitle: 'TUDO de FUNÇÃO do PRIMEIRO GRAU — Pedro Assaad',
            searchQuery: 'TUDO de FUNÇÃO do PRIMEIRO GRAU Pedro Assaad'
          },
          {
            title: 'Fique Tranquilo: Bruno',
            fullTitle: 'Função afim | Função do 1º grau (Aula completa) — Prof. Bruno',
            searchQuery: 'Função afim Função do 1 grau Aula completa Fique Tranquilo'
          },
          {
            title: 'Felippe Loureiro: IBFC',
            fullTitle: 'Concurso dos Correios - Matemática da Banca IBFC - Aula: Função do 1º grau — Prof. Felippe Loureiro',
            searchQuery: 'Concurso dos Correios Matemática da Banca IBFC Função do 1 grau Felippe Loureiro'
          }
        ],
        subtopics: [
          'Conceito de função, domínio, imagem e f(x) = ax + b',
          'Coeficiente angular, coeficiente linear, raiz e crescimento/decrescimento',
          'Leitura e interpretação de gráficos lineares em problemas'
        ]
      },
      {
        id: 'mb-11',
        order: 11,
        title: 'Função Quadrática (2º Grau)',
        tecHint: 'Matemática → Função de 2º Grau (Quadrática)',
        youtubeQuery: 'função do 2 grau função quadrática vértice concurso aula completa',
        lessons: [
          {
            title: 'Pedro Assaad (1h17)',
            fullTitle: 'Aprenda FUNÇÃO DO SEGUNDO GRAU de uma vez por todas — Pedro Assaad',
            searchQuery: 'Aprenda FUNÇÃO DO SEGUNDO GRAU de uma vez por todas Pedro Assaad'
          },
          {
            title: 'Marcemática: Completa',
            fullTitle: 'FUNÇÃO DO 2° GRAU | AULA COMPLETA | GRÁFICO, RAÍZES, MÁXIMO, MÍNIMO E QUESTÕES — Marcemática',
            searchQuery: 'FUNÇÃO DO 2 GRAU AULA COMPLETA GRÁFICO RAÍZES MÁXIMO MÍNIMO Marcemática'
          }
        ],
        subtopics: [
          'Parábola f(x) = ax² + bx + c: concavidade e interseção com os eixos',
          'Cálculo das raízes e estudo de sinal',
          'Coordenadas do vértice (Xv e Yv) para problemas de máximo e mínimo'
        ]
      },
      {
        id: 'mb-12',
        order: 12,
        title: 'Equações e Funções Exponenciais',
        tecHint: 'Matemática → Equação e Função Exponencial',
        youtubeQuery: 'equação e função exponencial concurso aula completa',
        lessons: [
          {
            title: 'Gis com Giz: Função (31m)',
            fullTitle: 'FUNÇÃO EXPONENCIAL - DEFINIÇÃO, VALOR NUMÉRICO, PROPRIEDADES E GRÁFICOS — Prof. Gis',
            searchQuery: 'FUNÇÃO EXPONENCIAL DEFINIÇÃO VALOR NUMÉRICO PROPRIEDADES E GRÁFICOS Gis com Giz'
          },
          {
            title: 'Ferretto: Equações (32m)',
            fullTitle: 'Função Exponencial: Equações Exponenciais - Parte 1 (Aula 5 de 7) — Prof. Ferretto',
            searchQuery: 'Função Exponencial Equações Exponenciais Parte 1 Professor Ferretto'
          },
          {
            title: 'Mat. Pra Passar: Marcão',
            fullTitle: 'Aprenda Funções e Equações Exponenciais em poucos passos — Matemática Pra Passar',
            searchQuery: 'Aprenda Funções e Equações Exponenciais em poucos passos Matemática Pra Passar'
          }
        ],
        subtopics: [
          'Propriedades das potências aplicadas a equações exponenciais',
          'Função exponencial: gráfico, crescimento e decaimento',
          'Problemas práticos de crescimento exponencial'
        ]
      },
      {
        id: 'mb-13',
        order: 13,
        title: 'Logaritmos e Função Logarítmica',
        tecHint: 'Matemática → Logaritmos e Função Logarítmica',
        youtubeQuery: 'logaritmos e função logarítmica concurso aula completa',
        lessons: [
          {
            title: 'Pedro Assaad (1h17)',
            fullTitle: '[GRATUITO] A melhor aula de LOGARITMO da sua vida!!! — Pedro Assaad',
            searchQuery: 'GRATUITO A melhor aula de LOGARITMO da sua vida Pedro Assaad'
          },
          {
            title: 'Fabrício Pessoa (1h06)',
            fullTitle: 'LOGARITMO + FUNÇÃO LOGARITMICA - COMPLETO — Prof. Fabrício Pessoa',
            searchQuery: 'LOGARITMO FUNÇÃO LOGARITMICA COMPLETO Fabrício Pessoa'
          },
          {
            title: 'Bizutemática (BB)',
            fullTitle: 'Propriedades dos Logaritmos: Passo a Passo | Matemática Banco do Brasil — Prof. Julio Cesar',
            searchQuery: 'Propriedades dos Logaritmos Passo a Passo Matemática Banco do Brasil Bizutemática'
          }
        ],
        subtopics: [
          'Definição e condição de existência dos logaritmos',
          'Propriedades operatórias (produto, quociente, potência e mudança de base)',
          'Equações logarítmicas e noções da função logarítmica'
        ]
      },
      {
        id: 'mb-14',
        order: 14,
        title: 'Progressão Aritmética (PA)',
        tecHint: 'Matemática → Progressão Aritmética (PA)',
        youtubeQuery: 'progressão aritmética pa concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos (1h37)',
            fullTitle: 'Matemática para Concursos - Aula de Progressão Aritmética — Prep Concursos',
            searchQuery: 'Matemática para Concursos Aula de Progressão Aritmética Prep Concursos'
          },
          {
            title: 'Mat. Pra Passar (1h26)',
            fullTitle: 'Como Interpretar Progressões Aritméticas (P.A.) — Matemática Pra Passar',
            searchQuery: 'Como Interpretar Progressões Aritméticas Matemática Pra Passar'
          },
          {
            title: 'Felippe Loureiro (2h21)',
            fullTitle: 'Como DOMINAR Progressão Aritmética para Concurso Público — Prof. Felippe Loureiro',
            searchQuery: 'Como DOMINAR Progressão Aritmética para Concurso Público Felippe Loureiro'
          }
        ],
        subtopics: [
          'Definição, classificação e cálculo da razão da PA',
          'Termo geral da PA e propriedades dos termos equidistantes',
          'Soma dos n primeiros termos de uma PA'
        ]
      },
      {
        id: 'mb-15',
        order: 15,
        title: 'Progressão Geométrica (PG)',
        tecHint: 'Matemática → Progressão Geométrica (PG)',
        youtubeQuery: 'progressão geométrica pg concurso aula completa',
        lessons: [
          {
            title: 'Mat. Pra Passar (1h29)',
            fullTitle: 'Como Estudar Progressão Geométrica para Concursos — Matemática Pra Passar',
            searchQuery: 'Como Estudar Progressão Geométrica para Concursos Matemática Pra Passar'
          },
          {
            title: 'Prep Concursos (1h06)',
            fullTitle: 'Matemática para Concursos - Aula de Progressão Geométrica — Prep Concursos',
            searchQuery: 'Matemática para Concursos Aula de Progressão Geométrica Prep Concursos'
          },
          {
            title: 'Mat. Pra Passar (44m)',
            fullTitle: 'Matemática para Concursos: Progressão Geométrica (P.G) em Exercícios — Matemática Pra Passar',
            searchQuery: 'Matemática para Concursos Progressão Geométrica em Exercícios Matemática Pra Passar'
          }
        ],
        subtopics: [
          'Definição, classificação e cálculo da razão da PG',
          'Termo geral da PG',
          'Soma dos termos de uma PG finita e soma da PG infinita'
        ]
      },
      {
        id: 'mb-16',
        order: 16,
        title: 'Geometria Plana (Perímetros, Áreas e Pitágoras)',
        tecHint: 'Matemática → Geometria Plana',
        youtubeQuery: 'geometria plana áreas e perímetros concurso aula completa',
        lessons: [
          {
            title: 'André Arruda (Gran)',
            fullTitle: 'Curso Gratuito | Matemática para Concursos | Geometria Plana e Teorema de Pitágoras — Gran',
            searchQuery: 'Curso Gratuito Matemática para Concursos Geometria Plana e Teorema de Pitágoras André Arruda'
          },
          {
            title: 'Felippe: Área/Perímetro',
            fullTitle: 'Aprenda a DOMINAR ÁREA E PERÍMETRO em Concursos Públicos — Prof. Felippe Loureiro',
            searchQuery: 'Aprenda a DOMINAR ÁREA E PERÍMETRO em Concursos Públicos Felippe Loureiro'
          },
          {
            title: 'DanDan (FGV)',
            fullTitle: 'Concurso IBGE 2026 | Matemática FGV: Geometria Básica (Área e Perímetro) — DanDan',
            searchQuery: 'Matemática FGV Geometria Básica Área e Perímetro DanDan'
          }
        ],
        subtopics: [
          'Ângulos, triângulos (tipos e semelhança) e Teorema de Pitágoras',
          'Perímetro e área de triângulos, quadrados, retângulos, trapézios e losangos',
          'Comprimento da circunferência e área do círculo'
        ]
      },
      {
        id: 'mb-17',
        order: 17,
        title: 'Geometria Espacial (Volumes de Sólidos)',
        tecHint: 'Matemática → Geometria Espacial',
        youtubeQuery: 'geometria espacial volumes prismas cilindro concurso aula completa',
        lessons: [
          {
            title: 'Matemática p/ Conc. #21',
            fullTitle: 'Etapa 1, Aula 21 - Geometria Espacial para Concursos: Prismas, Cilindros, Volume e Capacidade',
            searchQuery: 'Etapa 1 Aula 21 Geometria Espacial para Concursos Prismas Cilindros Volume e Capacidade'
          },
          {
            title: 'Mat. Pra Passar (38m)',
            fullTitle: 'ENEM: Como Aprender Geometria Espacial — Matemática Pra Passar',
            searchQuery: 'Como Aprender Geometria Espacial Matemática Pra Passar'
          },
          {
            title: 'Marcemática: Volumes',
            fullTitle: 'TODAS AS FÓRMULAS DE VOLUME EM UMA ÚNICA AULA! — Marcemática',
            searchQuery: 'TODAS AS FÓRMULAS DE VOLUME EM UMA ÚNICA AULA Marcemática'
          }
        ],
        subtopics: [
          'Elementos básicos de poliedros e sólidos geométricos',
          'Área total e volume do cubo e do paralelepípedo reto-retângulo',
          'Área da base, área lateral e volume do cilindro reto'
        ]
      }
    ]
  },
  {
    id: 'rlm',
    name: 'Raciocínio Lógico',
    shortName: 'RLM',
    pillLabel: 'RLM',
    icon: 'fa-solid fa-puzzle-piece',
    priority: 4,
    incidenceLabel: 'Cai em 6 de 10 provas',
    topics: [
      {
        id: 'rlm-01',
        order: 1,
        title: 'Proposições e Operadores Lógicos',
        tecHint: 'Raciocínio Lógico → Proposições: Definição, Reconhecimento / Operadores Lógicos',
        youtubeQuery: 'proposições e conectivos lógicos raciocínio lógico concurso aula',
        lessons: [
          {
            title: 'Douglas: Completa (1h30)',
            fullTitle: 'Proposições e Conectivos Lógicos | Aula Completa + 30 Questões de Concursos — Prof. Douglas',
            searchQuery: 'Proposições e Conectivos Lógicos Aula Completa 30 Questões de Concursos'
          },
          {
            title: 'Felippe Loureiro: Aula 1',
            fullTitle: 'Conectivos Lógicos - Aula 1 — Prof. Felippe Loureiro',
            url: 'https://www.youtube.com/watch?v=IOATFBOs2Ik'
          },
          {
            title: 'Mario Tossan: Aula 01',
            fullTitle: 'Proposição e Valor Lógico | Lógica Proposicional para Concursos — Mario Tossan',
            url: 'https://www.youtube.com/watch?v=dl1rlv61hWc'
          }
        ],
        subtopics: [
          'Conceito de proposição lógica e princípios fundamentais',
          'Diferença entre proposições, sentenças abertas, exclamativas e perguntas',
          'Conectivos: negação (~), conjunção (e), disjunção inclusiva (ou) e exclusiva (ou... ou)',
          'Condicional (se... então) e bicondicional (se e somente se)'
        ]
      },
      {
        id: 'rlm-02',
        order: 2,
        title: 'Tabela Verdade, Tautologia, Contradição e Contingência',
        tecHint: 'Raciocínio Lógico → Tabela Verdade das Proposições Compostas / Tautologia, Contradição e Contingência',
        youtubeQuery: 'tabela verdade tautologia contradição contingência concurso aula',
        lessons: [
          {
            title: 'Tabela Verdade: Guia',
            fullTitle: 'Tabela Verdade: O Guia Completo para Iniciantes!',
            url: 'https://www.youtube.com/watch?v=d-lSatKkzjw'
          },
          {
            title: 'Felippe: Tautologia',
            fullTitle: 'Aprenda de uma vez por todas TAUTOLOGIA, CONTRADIÇÃO E CONTIGÊNCIA - Aula 2 — Felippe Loureiro',
            url: 'https://www.youtube.com/watch?v=bLaHEPbecdg'
          },
          {
            title: 'Tiago Gomes: Questões',
            fullTitle: 'Tautologia Contradição Contingência — Teoria + Questões — Prof. Tiago Gomes',
            url: 'https://www.youtube.com/watch?v=0sC4UM_Mnxk'
          }
        ],
        subtopics: [
          'Regras práticas de valoração de cada conectivo',
          'Número de linhas da tabela-verdade (2^n) e ordem de precedência',
          'Identificação de tautologias, contradições e contingências'
        ]
      },
      {
        id: 'rlm-03',
        order: 3,
        title: 'Negação de Proposições Compostas e Leis de De Morgan',
        tecHint: 'Raciocínio Lógico → Equivalências Lógicas (Inclui Negação de Proposições Compostas)',
        youtubeQuery: 'negação de proposições leis de de morgan raciocínio lógico concurso aula',
        lessons: [
          {
            title: 'Diego Ribeiro (Gran)',
            fullTitle: 'Raciocinando com Lógica | Leis de De Morgan com Diego Ribeiro — Gran',
            searchQuery: 'Raciocinando com Lógica Leis de De Morgan Diego Ribeiro Gran'
          },
          {
            title: 'Felippe: Leis de Morgan',
            fullTitle: 'Como Aprender as Leis de Morgan para Concursos (+ FGV) — Prof. Felippe Loureiro',
            searchQuery: 'Leis de Morgan para Concursos Públicos Tabela-Verdade FGV Felippe Loureiro'
          },
          {
            title: 'Exatas pra Gabaritar',
            fullTitle: 'LEIS de DE MORGAN - RACIOCÍNIO LÓGICO — Exatas pra Gabaritar',
            searchQuery: 'LEIS de DE MORGAN RACIOCÍNIO LÓGICO Exatas pra Gabaritar'
          }
        ],
        subtopics: [
          'Leis de De Morgan: negação do "e" e do "ou"',
          'Negação da condicional ("Mantém a 1ª e Nega a 2ª")',
          'Negação da bicondicional e da disjunção exclusiva',
          'Negação de quantificadores (Todo, Algum, Nenhum)'
        ]
      },
      {
        id: 'rlm-04',
        order: 4,
        title: 'Equivalências Lógicas',
        tecHint: 'Raciocínio Lógico → Equivalências Lógicas (Inclui Negação de Proposições Compostas)',
        youtubeQuery: 'equivalências lógicas raciocínio lógico concurso aula completa',
        lessons: [
          {
            title: 'Exatas: Do Zero',
            fullTitle: 'EQUIVALÊNCIAS LÓGICAS APRENDA DO ZERO! — Exatas pra Gabaritar',
            url: 'https://www.youtube.com/watch?v=VaHbNxmPjWQ'
          },
          {
            title: 'Felippe Loureiro: Aula 1',
            fullTitle: 'Equivalência Lógica - Aula 1 — Prof. Felippe Loureiro',
            url: 'https://www.youtube.com/watch?v=8reMERHtggs'
          },
          {
            title: 'Mario Tossan: Parte 2',
            fullTitle: 'EQUIVALÊNCIAS LÓGICAS (parte 2) | Lógica para Concursos — Mario Tossan',
            url: 'https://www.youtube.com/watch?v=VoPV_GPxOQM'
          }
        ],
        subtopics: [
          'Equivalência 1 da condicional (contrapositiva: ~q → ~p)',
          'Equivalência 2 da condicional (disjuntiva: ~p ∨ q)',
          'Equivalências com bicondicional e propriedades distributivas'
        ]
      },
      {
        id: 'rlm-05',
        order: 5,
        title: 'Conjuntos e Diagramas de Venn',
        tecHint: 'Matemática → Conjuntos (Teoria dos Conjuntos e Diagramas de Venn)',
        youtubeQuery: 'teoria dos conjuntos diagramas de venn concurso aula completa',
        lessons: [
          {
            title: 'Felippe Loureiro (1h17)',
            fullTitle: 'Aula Completa de Conjuntos Para Nunca Mais Errar — Prof. Felippe Loureiro',
            searchQuery: 'Conjuntos Felippe Loureiro Aula Completa Para Nunca Mais Errar'
          },
          {
            title: 'Bizutemática: 3 Conjuntos',
            fullTitle: 'Diagrama de Venn com 3 Conjuntos: União | Matemática Curso Completo #05 — Bizutemática',
            searchQuery: 'Diagrama de Venn com 3 Conjuntos União Bizutemática'
          },
          {
            title: 'Marcemática: Venn',
            fullTitle: 'AULA 01 P4 - DIAGRAMA DE VENN - Teoria dos Conjuntos — Marcemática',
            searchQuery: 'DIAGRAMA DE VENN Teoria dos Conjuntos Marcemática'
          }
        ],
        subtopics: [
          'Pertinência, inclusão, subconjuntos e conjunto das partes',
          'União, intersecção, diferença e complementar',
          'Problemas práticos com diagramas de Venn (2 e 3 conjuntos)'
        ]
      },
      {
        id: 'rlm-06',
        order: 6,
        title: 'Lógica de Primeira Ordem e Diagramas Lógicos',
        tecHint: 'Raciocínio Lógico → Lógica de Primeira Ordem / Diagramas Lógicos e Proposições Categóricas',
        youtubeQuery: 'lógica de primeira ordem diagramas lógicos todo algum nenhum concurso aula',
        lessons: [
          {
            title: 'Tiago Gomes: Todo/Algum',
            fullTitle: 'Proposições do tipo: Todo, Algum e Nenhum — Prof. Tiago Gomes',
            url: 'https://www.youtube.com/watch?v=ibIxtX-hle8'
          },
          {
            title: 'Focus: 1ª Ordem',
            fullTitle: 'RLM para Concursos | Lógica de Argumentação com Quantificadores – Lógica de 1ª Ordem — Focus',
            searchQuery: 'Lógica de Argumentação com Quantificadores Lógica de 1 Ordem Focus Concursos'
          },
          {
            title: 'Exatas: Diagramas',
            fullTitle: 'DIAGRAMAS LÓGICOS - APRENDA EM POUCOS MINUTOS — Exatas pra Gabaritar',
            url: 'https://www.youtube.com/watch?v=NgB7VvBoDEc'
          }
        ],
        subtopics: [
          'Sentenças abertas, quantificador universal (∀) e existencial (∃)',
          'Representação em diagramas lógicos (Todo A é B, Algum A é B, Nenhum A é B)',
          'Dedução de conclusões válidas a partir de proposições categóricas'
        ]
      },
      {
        id: 'rlm-07',
        order: 7,
        title: 'Lógica de Argumentação',
        tecHint: 'Raciocínio Lógico → Lógica de Argumentação',
        youtubeQuery: 'lógica de argumentação validade de argumentos raciocínio lógico concurso aula',
        lessons: [
          {
            title: 'Felippe Loureiro (44m)',
            fullTitle: 'Aprenda Argumentação Lógica com Diagramas Passo a Passo — Prof. Felippe Loureiro',
            searchQuery: 'Argumentação Lógica Diagramas Passo a Passo Felippe Loureiro'
          },
          {
            title: 'Focus: Harrisson Davi',
            fullTitle: 'RLM para Concursos | Lógica de Argumentação — Focus Concursos',
            searchQuery: 'RLM para Concursos Lógica de Argumentação Prof Ratão Focus Concursos'
          },
          {
            title: 'Qconcursos: BNDES',
            fullTitle: 'Concurso BNDES - Aula de Raciocínio Lógico: Lógica de Argumentação — Qconcursos',
            searchQuery: 'Concurso BNDES Aula de Raciocínio Lógico Lógica de Argumentação Qconcursos'
          }
        ],
        subtopics: [
          'Premissas, conclusão e conceito de argumento válido vs. inválido',
          'Método das premissas verdadeiras para testar validade de argumentos compostos',
          'Principais regras de inferência (Modus Ponens, Modus Tollens e silogismos)'
        ]
      },
      {
        id: 'rlm-08',
        order: 8,
        title: 'Associação de Informações e Verdade/Mentira',
        tecHint: 'Raciocínio Lógico → Associação de Informações / Exercícios de "Verdade/Mentira"',
        youtubeQuery: 'associação lógica e verdades e mentiras raciocínio lógico concurso aula',
        lessons: [
          {
            title: 'Exatas: Associação (46m)',
            fullTitle: 'ASSOCIAÇÕES LÓGICAS DO ZERO (TEORIA E QUESTÕES) — Exatas pra Gabaritar',
            searchQuery: 'ASSOCIAÇÕES LÓGICAS DO ZERO TEORIA E QUESTÕES Exatas pra Gabaritar'
          },
          {
            title: 'Felippe Loureiro (39m)',
            fullTitle: 'Raciocínio Lógico para Concursos - Aula Associação Lógica — Prof. Felippe Loureiro',
            searchQuery: 'Raciocínio Lógico para Concursos Aula Associação Lógica Felippe Loureiro'
          },
          {
            title: 'FGV: Verdades e Mentiras',
            fullTitle: 'Raciocínio Lógico | Verdades e Mentiras | FGV',
            searchQuery: 'Raciocínio Lógico Verdades e Mentiras FGV Plantão de Dúvidas'
          }
        ],
        subtopics: [
          'Tabelas de correlação lógica (associação entre pessoas, cargos, objetos)',
          'Problemas clássicos de verdades e mentiras (contradição entre declarações)',
          'Estratégias de eliminação e hipótese por suposição'
        ]
      },
      {
        id: 'rlm-09',
        order: 9,
        title: 'Sequências Lógicas e Orientação Temporal/Espacial',
        tecHint: 'Raciocínio Lógico → Sequências de Números, Figuras, Letras e Palavras / Orientação Temporal',
        youtubeQuery: 'sequências lógicas orientação temporal calendários concurso aula',
        lessons: [
          {
            title: 'Exatas: Sequências (1h35)',
            fullTitle: 'SEQUÊNCIAS LÓGICAS - Decifre Padrões, Domine Questões! — Exatas pra Gabaritar',
            searchQuery: 'SEQUÊNCIAS LÓGICAS Decifre Padrões Domine Questões Exatas pra Gabaritar'
          },
          {
            title: 'Felippe Loureiro (50m)',
            fullTitle: 'Raciocínio Lógico para Concursos - Aula de Sequências Lógicas — Prof. Felippe Loureiro',
            searchQuery: 'Raciocínio Lógico para Concursos Aula de Sequências Lógicas Felippe Loureiro'
          },
          {
            title: 'Exatas: Calendários (47m)',
            fullTitle: 'RACIOCÍNIO TEMPORAL OU PROBLEMAS COM CALENDÁRIOS — Exatas pra Gabaritar',
            searchQuery: 'RACIOCÍNIO TEMPORAL PROBLEMAS COM CALENDÁRIOS Exatas pra Gabaritar'
          }
        ],
        subtopics: [
          'Sequências lógicas numéricas, alfabéticas e de figuras',
          'Problemas envolvendo calendários, dias da semana e ciclos periódicos',
          'Orientação espacial e ordenação (filas, posições, parentesco)'
        ]
      }
    ]
  },
  {
    id: 'informatica',
    name: 'Informática e TI',
    shortName: 'TI',
    pillLabel: 'TI',
    icon: 'fa-solid fa-laptop-code',
    priority: 5,
    incidenceLabel: 'Cai em 8 de 10 provas',
    topics: [
      {
        id: 'inf-01',
        order: 1,
        title: 'Hardware e Conceitos Básicos de Computação',
        tecHint: 'Informática → Hardware (Componentes, Memórias e Periféricos)',
        youtubeQuery: 'hardware memórias periféricos informática concurso aula completa',
        lessons: [
          {
            title: 'César Vianna (CEISC)',
            fullTitle: 'Noções de Informática para Concursos | Hardware e Memórias — Prof. César Vianna (CEISC)',
            searchQuery: 'Noções de Informática para Concursos Aula Gratuita César Vianna CEISC'
          },
          {
            title: 'Romilton Júnior',
            fullTitle: 'Hardware: Dispositivos de Armazenamento, Memórias e Periféricos — Prof. Romilton Júnior',
            url: 'https://www.youtube.com/watch?v=UY3vyeQc_XI'
          },
          {
            title: 'Léo Matos: Hardware',
            fullTitle: 'Aula Grátis sobre Hardware: Informática para Concursos Públicos — Prof. Léo Matos',
            searchQuery: 'Aula Grátis sobre Hardware Informática para Concursos Públicos Léo Matos'
          }
        ],
        subtopics: [
          'Placa-mãe, processador (CPU), barramentos e dispositivos de entrada/saída',
          'Tipos de memória: RAM, ROM, Cache, registradores e armazenamento (HD/SSD)',
          'Unidades de medida de informação (bit, byte, KB, MB, GB, TB)'
        ]
      },
      {
        id: 'inf-02',
        order: 2,
        title: 'Sistemas Operacionais: Windows 10/11 e Linux',
        tecHint: 'Informática → Sistemas Operacionais (Windows e Linux)',
        youtubeQuery: 'windows 10 11 e linux informática concurso aula completa',
        lessons: [
          {
            title: 'Alan Souza (1h13)',
            fullTitle: 'Informática para Concursos — Windows 11 — Prof. Alan Souza',
            searchQuery: 'Informática para Concursos Windows 11 Prof Alan Souza'
          },
          {
            title: 'Direção: Sistemas Op.',
            fullTitle: 'Noções de Sistemas Operacionais — Concurso Banco do Brasil — Direção Concursos',
            searchQuery: 'Noções de Sistemas Operacionais CONCURSO BANCO DO BRASIL Direção Concursos'
          },
          {
            title: 'Marcelo Narciso (46m)',
            fullTitle: 'AULA - SISTEMA OPERACIONAL WINDOWS | INFORMÁTICA PARA CONCURSOS — Prof. Marcelo Narciso',
            searchQuery: 'AULA SISTEMA OPERACIONAL WINDOWS INFORMÁTICA PARA CONCURSOS Marcelo Narciso'
          }
        ],
        subtopics: [
          'Windows 10 e 11: área de trabalho, Explorador de Arquivos, pastas, extensões e atalhos',
          'Configurações do sistema, gerenciador de tarefas e lixeira',
          'Noções de Linux: estrutura de diretórios e comandos básicos (ls, cd, mkdir, cp, mv, rm)'
        ]
      },
      {
        id: 'inf-03',
        order: 3,
        title: 'Suítes de Escritório (Word, Writer, PowerPoint e Impress)',
        tecHint: 'Informática → Suítes de Escritório (Word, Writer, PowerPoint, Impress)',
        youtubeQuery: 'word writer powerpoint impress informática concurso aula completa',
        lessons: [
          {
            title: 'Romilton: MS Office',
            fullTitle: 'MSOffice (Word, Excel, Powerpoint, Outlook) | Banca FGV — Prof. Romilton Júnior',
            searchQuery: 'MSOffice Word Excel Powerpoint Outlook FGV Romilton Júnior'
          },
          {
            title: 'Mansueto: Writer (52m)',
            fullTitle: 'LIBREOFFICE WRITER - AULA COMPLETA — Prof. Lucas Mansueto',
            searchQuery: 'LIBREOFFICE WRITER AULA COMPLETA Lucas Mansueto'
          },
          {
            title: 'Mansueto: Impress (30m)',
            fullTitle: 'LIBREOFFICE IMPRESS - AULA COMPLETA — Prof. Lucas Mansueto',
            searchQuery: 'LIBREOFFICE IMPRESS AULA COMPLETA Lucas Mansueto'
          }
        ],
        subtopics: [
          'Word e LibreOffice Writer: fonte, parágrafo, estilos, quebras e atalhos',
          'Cabeçalhos, rodapés, numeração, sumário automático, tabelas e mala direta',
          'PowerPoint e Impress: slide mestre, transições, animações e modos de exibição'
        ]
      },
      {
        id: 'inf-04',
        order: 4,
        title: 'Planilhas Eletrônicas (Excel e Calc) e Noções de Dados',
        tecHint: 'Informática → Planilhas Eletrônicas (Excel e Calc) / Bancos de Dados (Noções)',
        youtubeQuery: 'excel e libreoffice calc fórmulas funções informática concurso aula completa',
        lessons: [
          {
            title: 'Léo Matos: Excel (1h36)',
            fullTitle: 'Aulão de Excel para Concursos Públicos — Prof. Léo Matos',
            searchQuery: 'Aulão de Excel para Concursos Públicos Léo Matos'
          },
          {
            title: 'Gabriel Pacheco (Direção)',
            fullTitle: 'EXCEL PARA CONCURSOS PÚBLICOS: AS FUNÇÕES MAIS COBRADAS — Gabriel Pacheco',
            searchQuery: 'EXCEL PARA CONCURSOS PÚBLICOS AS FUNÇÕES MAIS COBRADAS Gabriel Pacheco'
          },
          {
            title: 'Mansueto: Calc (51m)',
            fullTitle: 'LIBREOFFICE CALC - AULA COMPLETA — Prof. Lucas Mansueto',
            searchQuery: 'LIBREOFFICE CALC AULA COMPLETA Lucas Mansueto'
          }
        ],
        subtopics: [
          'Células e referências relativa, absoluta ($A$1) e mista',
          'Funções básicas e condicionais: SOMA, MÉDIA, MÁXIMO, MÍNIMO, SE, E, OU, SOMASE, CONT.SE',
          'Funções de busca (PROCV, PROCX, ÍNDICE/CORRESP), filtros e gráficos',
          'Noções de organização e análise de dados (tabelas dinâmicas e bancos de dados básicos)'
        ]
      },
      {
        id: 'inf-05',
        order: 5,
        title: 'Redes de Computadores, Internet e Navegadores',
        tecHint: 'Informática → Redes de Computadores / Internet e Navegadores',
        youtubeQuery: 'redes de computadores internet protocolos navegadores informática concurso aula',
        lessons: [
          {
            title: 'Danilo Vilanova: Redes',
            fullTitle: 'INFORMÁTICA PARA CONCURSOS: REDES DE COMPUTADORES — Prof. Danilo Vilanova',
            url: 'https://www.youtube.com/watch?v=b4hb8XtIATo'
          },
          {
            title: 'Marcelo Narciso (1h17)',
            fullTitle: '1 HORA Só de Questões de Internet | Informática para Concursos — Prof. Marcelo Narciso',
            searchQuery: '1 HORA Só de Questões de Internet Informática Marcelo Narciso'
          },
          {
            title: 'Danilo: Resumão (40m)',
            fullTitle: 'Resumo DIRETO AO PONTO - Redes/Internet/Computação em nuvem — Prof. Danilo Vilanova',
            searchQuery: 'Resumo DIRETO AO PONTO Redes Internet Computação em nuvem Danilo Vilanova'
          }
        ],
        subtopics: [
          'Redes (LAN, MAN, WAN, Wi-Fi), Internet, Intranet e Extranet',
          'URL, IP, DNS e protocolos (HTTP, HTTPS, FTP, TCP/IP)',
          'Navegadores (Chrome, Edge, Firefox): guia anônima, cookies, cache, histórico e buscas avançadas'
        ]
      },
      {
        id: 'inf-06',
        order: 6,
        title: 'E-mail, Colaboração em Nuvem e Noções de IA',
        tecHint: 'Informática → Correio Eletrônico / Computação em Nuvem / Comportamentos Digitais',
        youtubeQuery: 'correio eletrônico computação em nuvem teams informática concurso aula',
        lessons: [
          {
            title: 'Roseli: MS Teams (2h44)',
            fullTitle: 'Informática - Live MS Teams — Prof.ª Roseli Prado',
            searchQuery: 'Informática Vunesp Live MS Teams Roseli Prado'
          },
          {
            title: 'Roseli: E-mail (2h19)',
            fullTitle: 'Vamos conversar sobre Correio eletrônico? — Prof.ª Roseli Prado',
            searchQuery: 'Vamos conversar sobre Correio eletrônico Roseli Prado'
          },
          {
            title: 'Nova: OneDrive (47m)',
            fullTitle: 'Informática para Concursos — ONEDRIVE — Nova Concursos',
            searchQuery: 'Informática ONEDRIVE Nova Concursos'
          }
        ],
        subtopics: [
          'E-mail (Para, CC, CCO), webmail vs. clientes (Outlook, Thunderbird) e protocolos SMTP, POP3, IMAP',
          'Computação em nuvem (IaaS, PaaS, SaaS) e armazenamento (OneDrive, Google Drive)',
          'Ferramentas de colaboração (Microsoft 365, Teams, SharePoint, Meet) e noções de Inteligência Artificial'
        ]
      },
      {
        id: 'inf-07',
        order: 7,
        title: 'Segurança da Informação (Malwares, Ataques, Criptografia e Backup)',
        tecHint: 'Informática → Segurança da Informação',
        youtubeQuery: 'segurança da informação malwares firewall backup informática concurso aula',
        lessons: [
          {
            title: 'Marcelo: Malwares (58m)',
            fullTitle: 'PROGRAMAS MALICIOSOS MAIS COBRADOS - SEGURANÇA DA INFORMAÇÃO — Prof. Marcelo Narciso',
            url: 'https://www.youtube.com/watch?v=fzy6v5wZHJY'
          },
          {
            title: 'Nova: Segurança (56m)',
            fullTitle: 'Concurso Caixa: Segurança da Informação - INFORMÁTICA — Nova Concursos',
            searchQuery: 'Concurso Caixa Segurança da Informação INFORMÁTICA Nova Concursos'
          },
          {
            title: 'Danilo: Backup (52m)',
            fullTitle: 'Como responder questões sobre Backup | Informática para Concursos — Prof. Danilo Vilanova',
            searchQuery: 'Como responder questões sobre Backup Danilo Vilanova'
          }
        ],
        subtopics: [
          'Princípios: Confidencialidade, Integridade, Disponibilidade e Autenticidade',
          'Malwares (vírus, worm, trojan, ransomware, spyware) e golpes (phishing, engenharia social, pharming)',
          'Defesas: antivírus, firewall, VPN, MFA, criptografia, assinatura digital e tipos de backup'
        ]
      },
      {
        id: 'inf-08',
        order: 8,
        title: 'Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)',
        tecHint: 'Direito Digital → LGPD (Lei nº 13.709/2018)',
        youtubeQuery: 'lgpd lei 13709 concurso aula completa',
        lessons: [
          {
            title: 'Herbert Almeida (Estratégia)',
            fullTitle: 'Lei Geral de Proteção de Dados Pessoais para Concursos - Lei 13.709/18 — Prof. Herbert Almeida',
            searchQuery: 'Lei Geral de Proteção de Dados Pessoais para Concursos Herbert Almeida'
          },
          {
            title: 'Gran Cursos: LGPD (55m)',
            fullTitle: 'LGPD para Concursos | 5 Tópicos Mais Cobrados em Provas! — Gran Cursos Online',
            searchQuery: 'LGPD para Concursos 5 Tópicos Mais Cobrados em Provas Gran Cursos'
          },
          {
            title: 'Danilo Vilanova (52m)',
            fullTitle: 'RESUMÃO DA LGPD (Lei Geral de Proteção de Dados) — Prof. Danilo Vilanova',
            searchQuery: 'RESUMÃO DA LGPD Lei Geral de Proteção de Dados Danilo Vilanova'
          }
        ],
        subtopics: [
          'Conceitos: dado pessoal, dado sensível, dado anonimizado e tratamento',
          'Papéis: titular, controlador, operador, encarregado (DPO) e ANPD',
          'Princípios, bases legais, direitos do titular e medidas de segurança'
        ]
      }
    ]
  },
  {
    id: 'administracao',
    name: 'Administração e Gestão Pública',
    shortName: 'Administração',
    pillLabel: 'Admin.',
    icon: 'fa-solid fa-sitemap',
    priority: 6,
    incidenceLabel: 'Cai em 5 de 10 provas',
    topics: [
      {
        id: 'adm-01',
        order: 1,
        title: 'Teorias da Administração, PODC, Estratégia e Decisão',
        tecHint: 'Administração Geral e Pública → Teorias da Administração / Planejamento e Processo Decisório / Estrutura',
        youtubeQuery: 'processo administrativo podc planejamento estrutura organizacional concurso aula',
        lessons: [
          {
            title: 'Giovanna Carranza: PODC',
            fullTitle: 'Processos Administrativos - Planejamento, Organização, Direção e Controle — Prof. Giovanna Carranza',
            searchQuery: 'Processos Administrativos Planejamento Organização Direção e Controle Giovanna Carranza'
          },
          {
            title: 'Eduardo Newman (QC)',
            fullTitle: 'Aula de Administração Pública | Processo Organizacional — Prof. Eduardo Newman (Qconcursos)',
            searchQuery: 'Aula de Administração Pública Processo Organizacional Eduardo Newman Qconcursos'
          },
          {
            title: 'Rodrigo Rennó (56m)',
            fullTitle: 'Estrutura Organizacional - Função Organização — Prof. Rodrigo Rennó',
            searchQuery: 'Estrutura Organizacional Função Organização Rodrigo Rennó'
          }
        ],
        subtopics: [
          'Abordagens da administração (clássica, burocrática, relações humanas e sistêmica)',
          'Funções administrativas: Planejamento, Organização, Direção e Controle (PODC)',
          'Planejamento estratégico (SWOT), tático e operacional; processo decisório',
          'Estruturas organizacionais, departamentalização e indicadores (eficiência, eficácia e efetividade)'
        ]
      },
      {
        id: 'adm-02',
        order: 2,
        title: 'Gestão de Pessoas e Cultura Organizacional',
        tecHint: 'Administração Geral e Pública → Gestão de Pessoas / Motivação, Liderança e Cultura Organizacional',
        youtubeQuery: 'gestão de pessoas motivação liderança cultura organizacional concurso aula',
        lessons: [
          {
            title: 'Raphael Nardelli: Liderança',
            fullTitle: 'Curso Teórico - Gestão de Pessoas: Direção, Comportamento e Liderança — Prof. Raphael Nardelli',
            searchQuery: 'Curso Teórico Gestão de Pessoas Direção Comportamento e Liderança Raphael Nardelli'
          },
          {
            title: 'Raphael Nardelli: Cultura',
            fullTitle: 'Gestão de Pessoas: Clima e Cultura Organizacional — Prof. Raphael Nardelli',
            searchQuery: 'Clima Organizacional Cultura Organizacional Raphael Nardelli'
          },
          {
            title: 'Stefan Fantini (Estratégia)',
            fullTitle: 'Gestão de Pessoas DO ZERO para Concursos — Prof. Stefan Fantini',
            searchQuery: 'Gestão de Pessoas DO ZERO para Concursos Stefan Fantini Estratégia'
          }
        ],
        subtopics: [
          'Motivação (Maslow e Herzberg) e estilos de liderança',
          'Cultura organizacional, clima organizacional e gestão de conflitos',
          'Comunicação organizacional (fluxos e barreiras) e trabalho em equipe',
          'Gestão por competências e avaliação de desempenho'
        ]
      },
      {
        id: 'adm-03',
        order: 3,
        title: 'Gestão de Processos e Qualidade',
        tecHint: 'Administração Geral e Pública → Gestão da Qualidade / Gestão de Processos',
        youtubeQuery: 'gestão da qualidade ferramentas pdca ishikawa gestão de processos concurso aula',
        lessons: [
          {
            title: 'Rodrigo Rennó (2h08)',
            fullTitle: 'Gestão da Qualidade - Excelência nos Serviços Públicos — Prof. Rodrigo Rennó',
            searchQuery: 'Gestão da Qualidade Excelência nos Serviços Públicos Rodrigo Rennó'
          },
          {
            title: 'Giovanna Carranza',
            fullTitle: 'Administração | Gestão de Processos e Qualidade — Prof. Giovanna Carranza',
            searchQuery: 'Administração Gestão de Processos e Qualidade Giovanna Carranza'
          },
          {
            title: 'Petronio Castro (35m)',
            fullTitle: 'Eficiência, Eficácia e Efetividade - Teoria e Exercícios — Prof. Petronio Castro',
            searchQuery: 'Eficiência Eficácia e Efetividade Teoria e Exercícios Petronio Castro'
          }
        ],
        subtopics: [
          'Conceitos de processo e simbologia básica de fluxogramas',
          'Ciclo PDCA e melhoria contínua',
          'Ferramentas: Ishikawa (Espinha de Peixe), Pareto, 5W2H e Brainstorming',
          'Excelência no atendimento ao cidadão e qualidade nos serviços'
        ]
      },
      {
        id: 'adm-04',
        order: 4,
        title: 'Administração de Recursos Materiais (Curva ABC, Estoques e Patrimônio)',
        tecHint: 'Administração de Recursos Materiais → Classificação e Gestão de Estoques / Armazenagem',
        youtubeQuery: 'administração de recursos materiais curva abc estoques concurso aula',
        lessons: [
          {
            title: 'Gran Cursos: Completa',
            fullTitle: 'Noções de Administração de Recursos Materiais: Aula Completa — Gran Cursos',
            searchQuery: 'Noções de Administração de Recursos Materiais Aula Completa Gran Cursos'
          },
          {
            title: 'Resumo Completo (Aula 05)',
            fullTitle: 'Administração de Recursos Materiais para Concursos: Resumo Completo e Pegadinhas',
            searchQuery: 'Administração de Recursos Materiais para Concursos Resumo Completo e Pegadinhas'
          },
          {
            title: 'Campanario (Estratégia)',
            fullTitle: 'Revisando por Questões: Administração de Materiais — Prof. Ricardo Campanario',
            searchQuery: 'Revisando por Questões Administração de Materiais Ricardo Campanario'
          }
        ],
        subtopics: [
          'Classificação de materiais: Curva ABC e Criticidade XYZ',
          'Gestão de estoques: estoque mínimo, máximo, ponto de pedido e inventário',
          'Recebimento, armazenagem, distribuição e controle patrimonial'
        ]
      },
      {
        id: 'adm-05',
        order: 5,
        title: 'Noções de Licitações e Contratos (Lei nº 14.133/2021)',
        tecHint: 'Direito Administrativo → Licitações e Contratos (Lei nº 14.133/2021)',
        youtubeQuery: 'lei 14133 nova lei de licitações noções concurso aula completa',
        lessons: [
          {
            title: 'Herbert Almeida (2h45)',
            fullTitle: 'Tudo sobre Lei de Licitações para Concursos de Nível Médio — Prof. Herbert Almeida',
            searchQuery: 'Tudo sobre Lei de Licitações para Concursos de Nível Médio Herbert Almeida'
          },
          {
            title: 'Estratégia: Questões (1h12)',
            fullTitle: 'Lei 14.133/21 em Questões — Estratégia Concursos',
            searchQuery: 'Lei 14.133/21 em Questões Semana Nacional Estratégia Concursos'
          },
          {
            title: 'Clovis Feitosa (Carranza)',
            fullTitle: 'Noções de Licitação Pública | Aula Teórica Completa — Prof. Clovis Feitosa',
            searchQuery: 'Noções de Licitação Pública Aula Teórica Completa Clovis Feitosa Carranza'
          }
        ],
        subtopics: [
          'Princípios e objetivos das compras públicas na Lei nº 14.133/2021',
          'Modalidades de licitação (pregão, concorrência, concurso, leilão, diálogo competitivo)',
          'Contratação direta (dispensa e inexigibilidade) e noções de contratos'
        ]
      },
      {
        id: 'adm-06',
        order: 6,
        title: 'Modelos de Administração Pública e Governança',
        tecHint: 'Administração Geral e Pública → Modelos de Administração Pública e Governança',
        youtubeQuery: 'modelos de administração pública patrimonialista burocrática gerencial governança concurso aula',
        lessons: [
          {
            title: 'Alan Gestão (1h29)',
            fullTitle: 'Modelos Teóricos de Administração Pública: Patrimonialista, Burocrático e Gerencial — Prof. Alan Gestão',
            searchQuery: 'Modelos de Administração Pública Patrimonialista Burocrático e Gerencial Alan Gestão'
          },
          {
            title: 'Rodrigo Rennó: Modelos',
            fullTitle: 'Modelos de Gestão Pública - Patrimonialismo, Burocracia e Gerencialismo — Prof. Rodrigo Rennó',
            searchQuery: 'Modelos de Gestão Pública Patrimonialismo Burocracia e Gerencialismo Rodrigo Rennó'
          },
          {
            title: 'Carranza: Governança',
            fullTitle: 'Governança, Governabilidade e Accountability na Administração Pública — Prof. Giovanna Carranza',
            searchQuery: 'Governança Governabilidade e Accountability Giovanna Carranza'
          }
        ],
        subtopics: [
          'Evolução dos modelos: patrimonialista, burocrática e gerencial',
          'Reformas administrativas no Brasil (DASP, Decreto-Lei 200/1967, PDRAE 1995)',
          'Governança pública, governabilidade, transparência e accountability'
        ]
      },
      {
        id: 'adm-07',
        order: 7,
        title: 'Princípios Constitucionais (LIMPE) e Organização Administrativa',
        tecHint: 'Direito Administrativo → Princípios e Organização da Administração Pública',
        youtubeQuery: 'princípios limpe administração direta e indireta direito administrativo concurso aula',
        lessons: [
          {
            title: 'Vencendo Conc.: LIMPE (1h16)',
            fullTitle: 'Conceitos de Administração Pública e Princípios (LIMPE) — Vencendo Concursos',
            searchQuery: 'Conceitos de Administração Pública e Princípios da Administração Pública Vencendo Concursos'
          },
          {
            title: 'Alan Gestão: Direta/Ind. (54m)',
            fullTitle: 'ADMINISTRAÇÃO PÚBLICA DIRETA E INDIRETA (TEORIA + QUESTÕES) — Prof. Alan Gestão',
            searchQuery: 'ADMINISTRAÇÃO PÚBLICA DIRETA E INDIRETA TEORIA QUESTÕES Prof Alan Gestão'
          },
          {
            title: 'JUS POLIS: Questões (1h11)',
            fullTitle: 'DIREITO ADMINISTRATIVO EM QUESTÕES - PRINCÍPIOS — JUS POLIS',
            searchQuery: 'DIREITO ADMINISTRATIVO EM QUESTÕES PRINCÍPIOS JUS POLIS'
          }
        ],
        subtopics: [
          'Princípios expressos na Constituição (LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência)',
          'Desconcentração vs. descentralização administrativa',
          'Administração Direta e Indireta (Autarquias, Fundações Públicas, Empresas Públicas e Sociedades de Economia Mista)'
        ]
      }
    ]
  },
  {
    id: 'estatistica',
    name: 'Estatística e Probabilidade',
    shortName: 'Estatística',
    pillLabel: 'Estatística',
    icon: 'fa-solid fa-chart-pie',
    priority: 7,
    incidenceLabel: 'Cai em 3 de 10 provas',
    topics: [
      {
        id: 'est-01',
        order: 1,
        title: 'Princípio Fundamental da Contagem e Permutações',
        tecHint: 'Matemática → Análise Combinatória (Princípio da Contagem e Permutações)',
        youtubeQuery: 'princípio fundamental da contagem e permutação concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos (59m)',
            fullTitle: 'Princípio Fundamental da Contagem e Permutação Simples — Prep Concursos',
            searchQuery: 'Princípio Fundamental da Contagem Permutação Simples Prep Concursos'
          },
          {
            title: 'Felippe: Permutação',
            fullTitle: 'Análise Combinatória: Aprenda Permutação para Concursos — Prof. Felippe Loureiro',
            searchQuery: 'Análise Combinatória Aprenda Permutação para Concursos Felippe Loureiro'
          },
          {
            title: 'Marcemática (40m)',
            fullTitle: 'PRINCÍPIO FUNDAMENTAL DA CONTAGEM (PFC) — Marcemática',
            searchQuery: 'PRINCÍPIO FUNDAMENTAL DA CONTAGEM PFC Marcemática'
          }
        ],
        subtopics: [
          'Princípio Fundamental da Contagem (multiplicativo e aditivo) e fatorial',
          'Permutação simples e anagramas',
          'Permutação com repetição e permutação circular'
        ]
      },
      {
        id: 'est-02',
        order: 2,
        title: 'Arranjo Simples e Combinação Simples',
        tecHint: 'Matemática → Análise Combinatória (Arranjos e Combinações)',
        youtubeQuery: 'arranjo e combinação simples análise combinatória concurso aula completa',
        lessons: [
          {
            title: 'Felippe: Combinação (1h01)',
            fullTitle: 'Aprenda Análise Combinatória e Combinação Simples em 1 Aula — Prof. Felippe Loureiro',
            searchQuery: 'Aprenda Análise Combinatória e Combinação Simples em 1 Aula Felippe Loureiro'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Arranjo e Combinação - Como Gabaritar nos Concursos — Matemática Pra Passar',
            searchQuery: 'Arranjo e Combinação Como Gabaritar nos Concursos Matemática Pra Passar'
          },
          {
            title: 'Gran: Arranjo x Comb.',
            fullTitle: 'Análise Combinatória | Arranjo x Combinação — Gran Cursos',
            searchQuery: 'Análise Combinatória Arranjo Combinação Gran Cursos'
          }
        ],
        subtopics: [
          'Diferença prática entre arranjo (ordem importa) e combinação (ordem não importa)',
          'Fórmula e problemas de arranjo simples',
          'Fórmula e problemas de combinação simples e com restrições'
        ]
      },
      {
        id: 'est-03',
        order: 3,
        title: 'Estatística Descritiva: Variáveis, Tabelas e Gráficos',
        tecHint: 'Estatística → Estatística Descritiva (Tipos de Variáveis, Tabelas e Gráficos)',
        youtubeQuery: 'estatística descritiva variáveis tabelas gráficos concurso aula completa',
        lessons: [
          {
            title: 'Diego Ribeiro (59m)',
            fullTitle: 'Estatística Descritiva | Concurso Caixa — Prof. Diego Ribeiro (Gran)',
            searchQuery: 'Estatística Descritiva Caixa Econômica Federal Diego Ribeiro Gran'
          },
          {
            title: 'Arthur Lima (Direção)',
            fullTitle: 'Estatística Descritiva, Tabelas e Gráficos — Concurso Caixa e CNU — Arthur Lima',
            searchQuery: 'Estatística Descritiva Tabelas e Gráficos Arthur Lima Direção Concursos'
          },
          {
            title: 'Jhoni Zini (Focus)',
            fullTitle: 'Aula 01 - Estatística Descritiva: Variáveis, Tabelas e Gráficos — Prof. Jhoni Zini',
            searchQuery: 'Estatística Descritiva Variáveis Tabelas e Gráficos Jhoni Zini Focus'
          }
        ],
        subtopics: [
          'População, amostra e classificação de variáveis (qualitativas e quantitativas)',
          'Distribuição de frequências: absoluta, relativa e acumulada',
          'Leitura de gráficos: colunas, barras, setores, linhas e histogramas'
        ]
      },
      {
        id: 'est-04',
        order: 4,
        title: 'Medidas de Tendência Central e de Posição',
        tecHint: 'Estatística → Medidas de Posição e Tendência Central',
        youtubeQuery: 'média mediana moda quartis percentis estatística concurso aula completa',
        lessons: [
          {
            title: 'Tendência Central (45m)',
            fullTitle: 'Medidas de Tendência Central: Média, Mediana e Moda — Caixa/IBGE',
            searchQuery: 'Medidas de Tendência Central Média Mediana e Moda concurso Caixa IBGE'
          },
          {
            title: 'Marcos Aba: Quartis',
            fullTitle: 'Medidas de Posição: Quartis, Decis e Percentis — Estatística — Marcos Aba',
            searchQuery: 'Medidas de Posição Quartis Decis e Percentis Estatística Marcos Aba'
          },
          {
            title: 'Gis com Giz: Média/Moda',
            fullTitle: 'Média, Moda e Mediana | Medidas de Tendência Central — Gis com Giz',
            searchQuery: 'Média Moda e Mediana Medidas de Tendência Central Gis com Giz'
          }
        ],
        subtopics: [
          'Média aritmética simples, média ponderada e média geométrica',
          'Mediana e Moda (em dados não agrupados e agrupados)',
          'Medidas de posição: mínimo, máximo, quartis, decis e percentis'
        ]
      },
      {
        id: 'est-05',
        order: 5,
        title: 'Medidas de Dispersão (Amplitude, Variância, Desvio-Padrão e CV)',
        tecHint: 'Estatística → Medidas de Dispersão',
        youtubeQuery: 'variância desvio padrão coeficiente de variação estatística concurso aula completa',
        lessons: [
          {
            title: 'Jhoni Zini: Dispersão',
            fullTitle: 'Estatística para Concursos: Medidas de Dispersão e Coeficiente de Variação — Jhoni Zini',
            searchQuery: 'Estatística para Concursos Medidas de Dispersão Coeficiente de Variação Jhoni Zini'
          },
          {
            title: 'Guilherme Neves (Caixa)',
            fullTitle: 'Medidas de Dispersão: Variância, Desvio Padrão e CV — Prof. Guilherme Neves',
            searchQuery: 'Medidas de Dispersão Variância Desvio Padrão Guilherme Neves'
          },
          {
            title: 'Gis com Giz: Dispersão',
            fullTitle: 'Medidas de Dispersão: Amplitude, Variância e Desvio-Padrão — Gis com Giz',
            searchQuery: 'Medidas de Dispersão Amplitude Variância Desvio Padrão Gis com Giz'
          }
        ],
        subtopics: [
          'Amplitude total e amplitude interquartil',
          'Cálculo e propriedades da variância e do desvio-padrão',
          'Coeficiente de variação (comparação de dispersão entre conjuntos)'
        ]
      },
      {
        id: 'est-06',
        order: 6,
        title: 'Noções de Correlação Linear Simples',
        tecHint: 'Estatística → Correlação e Regressão Linear',
        youtubeQuery: 'correlação linear coeficiente de pearson estatística concurso aula',
        lessons: [
          {
            title: 'Jhoni Zini: Correlação',
            fullTitle: 'Correlação Linear de Pearson e Regressão Linear — Estatística para Concursos — Jhoni Zini',
            searchQuery: 'Correlação Linear de Pearson Estatística para Concursos Jhoni Zini'
          },
          {
            title: 'Estratégia: Correlação',
            fullTitle: 'Correlação Linear e Regressão — Concurso Caixa (Estatística) — Estratégia',
            searchQuery: 'Correlação Linear Concurso Caixa Estatística Estratégia'
          },
          {
            title: 'Marcos Aba: Pearson',
            fullTitle: 'Coeficiente de Correlação Linear de Pearson — Estatística — Marcos Aba',
            searchQuery: 'Coeficiente de Correlação Linear de Pearson Marcos Aba'
          }
        ],
        subtopics: [
          'Conceito de covariância e diagrama de dispersão',
          'Coeficiente de correlação linear de Pearson (interpretação de -1 a +1)',
          'Diferença entre correlação positiva, negativa e nula'
        ]
      },
      {
        id: 'est-07',
        order: 7,
        title: 'Probabilidade Básica (União e Evento Complementar)',
        tecHint: 'Estatística → Probabilidade (Definição Clássica, União e Complementar)',
        youtubeQuery: 'probabilidade básica concurso aula completa',
        lessons: [
          {
            title: 'Felippe Loureiro (1h04)',
            fullTitle: 'Probabilidade para Concursos: Aula Completa do Zero — Prof. Felippe Loureiro',
            searchQuery: 'Probabilidade para Concursos Aula Completa do Zero Felippe Loureiro'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Probabilidade para Concursos: Como Nunca Mais Errar — Matemática Pra Passar',
            searchQuery: 'Probabilidade para Concursos Como Nunca Mais Errar Matemática Pra Passar'
          },
          {
            title: 'Prep Concursos',
            fullTitle: 'Aula Completa de Probabilidade para Concursos — Prep Concursos',
            searchQuery: 'Aula Completa de Probabilidade para Concursos Prep Concursos'
          }
        ],
        subtopics: [
          'Experimento aleatório, espaço amostral, evento e definição clássica',
          'Probabilidade do evento complementar',
          'Probabilidade da união de eventos (mutuamente exclusivos ou não)'
        ]
      },
      {
        id: 'est-08',
        order: 8,
        title: 'Probabilidade Condicional, Independência e Teorema de Bayes',
        tecHint: 'Estatística → Probabilidade Condicional, Eventos Independentes e Teorema de Bayes',
        youtubeQuery: 'probabilidade condicional e teorema de bayes concurso aula completa',
        lessons: [
          {
            title: 'Diego Ribeiro: Bayes',
            fullTitle: 'Probabilidade Condicional e Teorema de Bayes — Concurso Caixa (Gran)',
            searchQuery: 'Probabilidade Condicional Teorema de Bayes Caixa Diego Ribeiro Gran'
          },
          {
            title: 'Ferretto: Condicional',
            fullTitle: 'Probabilidade Condicional e Eventos Independentes — Prof. Ferretto',
            searchQuery: 'Probabilidade Condicional Eventos Independentes Professor Ferretto'
          },
          {
            title: 'Jhoni Zini: Bayes',
            fullTitle: 'Teorema de Bayes e Probabilidade Condicional — Questões de Concurso — Jhoni Zini',
            searchQuery: 'Teorema de Bayes Probabilidade Condicional Questões de Concurso Jhoni Zini'
          }
        ],
        subtopics: [
          'Probabilidade condicional (redução do espaço amostral)',
          'Eventos independentes e regra da multiplicação de probabilidades',
          'Aplicações práticas do Teorema de Bayes'
        ]
      }
    ]
  },
  {
    id: 'mat-financeira',
    name: 'Matemática Financeira',
    shortName: 'Mat. Financeira',
    pillLabel: 'Mat. Fin.',
    icon: 'fa-solid fa-coins',
    priority: 8,
    incidenceLabel: 'Cai em 2 de 10 provas (Bancos)',
    topics: [
      {
        id: 'mf-01',
        order: 1,
        title: 'Conceitos Iniciais e Juros Simples',
        tecHint: 'Matemática Financeira → Juros Simples',
        youtubeQuery: 'juros simples matemática financeira concurso aula completa',
        lessons: [
          {
            title: 'Prep Concursos (1h02)',
            fullTitle: 'Matemática Financeira: Juros Simples do Zero — Prep Concursos',
            searchQuery: 'Matemática Financeira Juros Simples do Zero Prep Concursos'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Juros Simples para Concursos Bancários (BB e Caixa) — Matemática Pra Passar',
            searchQuery: 'Juros Simples para Concursos Bancários BB Caixa Matemática Pra Passar'
          },
          {
            title: 'Felippe Loureiro',
            fullTitle: 'Juros Simples Passo a Passo — Prof. Felippe Loureiro',
            searchQuery: 'Juros Simples Passo a Passo Felippe Loureiro'
          }
        ],
        subtopics: [
          'Valor do dinheiro no tempo: capital, juros, taxa, prazo e montante',
          'Fórmulas de juros simples (J = C · i · t) e montante',
          'Taxas proporcionais e ajuste entre unidade da taxa e do prazo'
        ]
      },
      {
        id: 'mf-02',
        order: 2,
        title: 'Juros Compostos e Prazos Fracionários',
        tecHint: 'Matemática Financeira → Juros Compostos',
        youtubeQuery: 'juros compostos matemática financeira concurso aula completa',
        lessons: [
          {
            title: 'Guilherme Neves (BB/Caixa)',
            fullTitle: 'Juros Compostos e Convenções Linear e Exponencial — Prof. Guilherme Neves',
            searchQuery: 'Juros Compostos Convenção Linear e Exponencial Guilherme Neves'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Juros Compostos para Concursos Bancários — Matemática Pra Passar',
            searchQuery: 'Juros Compostos para Concursos Bancários Matemática Pra Passar'
          },
          {
            title: 'Prep Concursos',
            fullTitle: 'Matemática Financeira: Juros Compostos — Prep Concursos',
            searchQuery: 'Matemática Financeira Juros Compostos Prep Concursos'
          }
        ],
        subtopics: [
          'Fórmula do montante composto M = C · (1 + i)^t',
          'Cálculo de valor presente (descapitalização composta)',
          'Convenção linear e convenção exponencial para prazos fracionários'
        ]
      },
      {
        id: 'mf-03',
        order: 3,
        title: 'Taxas Equivalentes, Nominais e Efetivas',
        tecHint: 'Matemática Financeira → Taxas de Juros (Equivalentes, Nominais e Efetivas)',
        youtubeQuery: 'taxas equivalentes nominais e efetivas matemática financeira concurso aula',
        lessons: [
          {
            title: 'Estratégia: Taxas',
            fullTitle: 'Taxas Proporcionais, Equivalentes, Nominais e Efetivas — Estratégia Concursos',
            searchQuery: 'Taxas Proporcionais Equivalentes Nominais e Efetivas Estratégia'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Taxas Equivalentes, Nominais e Efetivas — Banco do Brasil e Caixa — MPP',
            searchQuery: 'Taxas Equivalentes Nominais e Efetivas Banco do Brasil Caixa Matemática Pra Passar'
          },
          {
            title: 'Prep Concursos',
            fullTitle: 'Aula de Taxas Equivalentes e Efetivas — Matemática Financeira — Prep Concursos',
            searchQuery: 'Taxas Equivalentes e Efetivas Matemática Financeira Prep Concursos'
          }
        ],
        subtopics: [
          'Taxas equivalentes no regime de juros compostos',
          'Relação entre taxa nominal e taxa efetiva (capitalização mensal/trimestral/semestral)',
          'Conversão de taxas em questões de bancos'
        ]
      },
      {
        id: 'mf-04',
        order: 4,
        title: 'Taxa Aparente, Inflação e Taxa Real (Equação de Fisher)',
        tecHint: 'Matemática Financeira → Taxa Aparente, Inflação e Taxa Real',
        youtubeQuery: 'taxa real taxa aparente inflação matemática financeira concurso aula',
        lessons: [
          {
            title: 'Guilherme Neves',
            fullTitle: 'Taxa Aparente, Inflação e Taxa Real (Equação de Fisher) — Prof. Guilherme Neves',
            searchQuery: 'Taxa Aparente Inflação e Taxa Real Equação de Fisher Guilherme Neves'
          },
          {
            title: 'Gran Cursos (Caixa/BB)',
            fullTitle: 'Taxa Real e Taxa Aparente — Matemática Financeira para Caixa/BB — Gran',
            searchQuery: 'Taxa Real e Taxa Aparente Matemática Financeira Caixa BB Gran Cursos'
          },
          {
            title: 'Marcos Aba',
            fullTitle: 'Taxa Real, Aparente e Inflação — Matemática Financeira — Marcos Aba',
            searchQuery: 'Taxa Real Aparente e Inflação Matemática Financeira Marcos Aba'
          }
        ],
        subtopics: [
          'Conceito de taxa aparente (nominal de mercado), inflação e ganho real',
          'Equação de Fisher: (1 + i_aparente) = (1 + i_real) · (1 + inflação)',
          'Problemas práticos de rentabilidade acima ou abaixo da inflação'
        ]
      },
      {
        id: 'mf-05',
        order: 5,
        title: 'Descontos Simples e Compostos (Comercial e Racional)',
        tecHint: 'Matemática Financeira → Descontos (Simples e Compostos)',
        youtubeQuery: 'desconto simples e composto racional comercial concurso aula completa',
        lessons: [
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Desconto Simples Comercial e Racional — Concursos Bancários — MPP',
            searchQuery: 'Desconto Simples Comercial e Racional Concursos Bancários Matemática Pra Passar'
          },
          {
            title: 'Gran: Descontos',
            fullTitle: 'Descontos Simples e Compostos — Matemática Financeira (Caixa/BB) — Gran',
            searchQuery: 'Descontos Simples e Compostos Matemática Financeira Caixa BB Gran'
          },
          {
            title: 'Guilherme Neves',
            fullTitle: 'Desconto Racional e Comercial — Questões Cesgranrio — Prof. Guilherme Neves',
            searchQuery: 'Desconto Racional e Comercial Questões Cesgranrio Guilherme Neves'
          }
        ],
        subtopics: [
          'Valor nominal, valor atual (líquido) e prazo de antecipação',
          'Desconto simples comercial (por fora) e racional (por dentro)',
          'Desconto composto racional e relação com taxa efetiva'
        ]
      },
      {
        id: 'mf-06',
        order: 6,
        title: 'Equivalência Financeira de Capitais',
        tecHint: 'Matemática Financeira → Equivalência de Capitais',
        youtubeQuery: 'equivalência de capitais fluxo de caixa matemática financeira concurso aula',
        lessons: [
          {
            title: 'Gran: Equivalência',
            fullTitle: 'Equivalência de Capitais e Fluxo de Caixa — Concurso Caixa/BB — Gran',
            searchQuery: 'Equivalência de Capitais Fluxo de Caixa Concurso Caixa BB Gran'
          },
          {
            title: 'Guilherme Neves',
            fullTitle: 'Equivalência Financeira de Capitais (Data Focal) — Prof. Guilherme Neves',
            searchQuery: 'Equivalência Financeira de Capitais Data Focal Guilherme Neves'
          },
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Equivalência de Capitais para Concursos Bancários — Matemática Pra Passar',
            searchQuery: 'Equivalência de Capitais para Concursos Bancários Matemática Pra Passar'
          }
        ],
        subtopics: [
          'Diagramas de fluxo de caixa e conceito de data focal',
          'Equivalência de capitais no regime simples e no regime composto',
          'Substituição e renegociação de títulos na mesma data focal'
        ]
      },
      {
        id: 'mf-07',
        order: 7,
        title: 'Séries Uniformes de Pagamentos (Postecipadas e Antecipadas)',
        tecHint: 'Matemática Financeira → Séries Uniformes (Rendas Certas)',
        youtubeQuery: 'séries uniformes de pagamentos rendas certas matemática financeira concurso aula',
        lessons: [
          {
            title: 'Gran: Séries Uniformes',
            fullTitle: 'Séries Uniformes (Postecipadas e Antecipadas) — Caixa/BB — Gran',
            searchQuery: 'Séries Uniformes Postecipadas e Antecipadas Caixa BB Gran'
          },
          {
            title: 'Guilherme Neves',
            fullTitle: 'Séries Uniformes de Pagamentos — Cesgranrio — Prof. Guilherme Neves',
            searchQuery: 'Séries Uniformes de Pagamentos Cesgranrio Guilherme Neves'
          },
          {
            title: 'Arthur Lima',
            fullTitle: 'Matemática Financeira: Séries Uniformes e Financiamentos — Arthur Lima',
            searchQuery: 'Matemática Financeira Séries Uniformes Financiamentos Arthur Lima'
          }
        ],
        subtopics: [
          'Conceito de série uniforme: valor presente (VP) e valor futuro (VF)',
          'Séries postecipadas (sem entrada) vs. séries antecipadas (com entrada)',
          'Séries diferidas (com carência)'
        ]
      },
      {
        id: 'mf-08',
        order: 8,
        title: 'Sistemas de Amortização (Tabela Price, SAC e SAM)',
        tecHint: 'Matemática Financeira → Sistemas de Amortização (Price, SAC e SAM)',
        youtubeQuery: 'sistemas de amortização sac price sam concurso aula completa',
        lessons: [
          {
            title: 'Mat. Pra Passar',
            fullTitle: 'Sistemas de Amortização SAC, Price e SAM — Caixa/BB — MPP',
            searchQuery: 'Sistemas de Amortização SAC Price SAM Caixa BB Matemática Pra Passar'
          },
          {
            title: 'Prep Concursos',
            fullTitle: 'Sistemas de Amortização (Price e SAC) — Aula Completa — Prep Concursos',
            searchQuery: 'Sistemas de Amortização Price e SAC Aula Completa Prep Concursos'
          },
          {
            title: 'Gran: Cesgranrio',
            fullTitle: 'Tabela Price e Sistema SAC — Questões Cesgranrio — Gran Cursos',
            searchQuery: 'Tabela Price e Sistema SAC Questões Cesgranrio Gran Cursos'
          }
        ],
        subtopics: [
          'Tabela Price (Sistema Francês): prestações constantes, juros decrescentes e amortização crescente',
          'Sistema SAC: amortização constante, juros e prestações decrescentes',
          'Noções do Sistema de Amortização Misto (SAM) e cálculo de saldo devedor'
        ]
      },
      {
        id: 'mf-09',
        order: 9,
        title: 'Fluxo de Caixa: VPL e TIR',
        tecHint: 'Matemática Financeira → Análise de Investimentos (VPL e TIR)',
        youtubeQuery: 'vpl e tir análise de investimentos matemática financeira concurso aula',
        lessons: [
          {
            title: 'Gran: VPL e TIR',
            fullTitle: 'Análise de Investimentos: VPL e TIR — Concurso Caixa/BB — Gran',
            searchQuery: 'Análise de Investimentos VPL e TIR Concurso Caixa BB Gran'
          },
          {
            title: 'Arthur Lima',
            fullTitle: 'Fluxo de Caixa, VPL e TIR — Matemática Financeira para Concursos — Arthur Lima',
            searchQuery: 'Fluxo de Caixa VPL e TIR Matemática Financeira para Concursos Arthur Lima'
          },
          {
            title: 'Guilherme Neves',
            fullTitle: 'VPL e TIR em Questões da Cesgranrio — Prof. Guilherme Neves',
            searchQuery: 'VPL e TIR Questões Cesgranrio Guilherme Neves'
          }
        ],
        subtopics: [
          'Taxa Mínima de Atratividade (TMA) e Fluxo de Caixa descontado',
          'Cálculo e critério de decisão pelo Valor Presente Líquido (VPL)',
          'Conceito e comparação de projetos pela Taxa Interna de Retorno (TIR)'
        ]
      },
      {
        id: 'mf-10',
        order: 10,
        title: 'Noções de Calculadora Financeira HP-12C',
        tecHint: 'Matemática Financeira → Calculadora HP-12C',
        youtubeQuery: 'calculadora hp 12c matemática financeira concurso caixa aula',
        lessons: [
          {
            title: 'Gran: HP-12C (Caixa)',
            fullTitle: 'Calculadora HP-12C para o Concurso da Caixa — Aula Completa — Gran',
            searchQuery: 'Calculadora HP 12C Concurso da Caixa Aula Completa Gran Cursos'
          },
          {
            title: 'Estratégia: HP-12C',
            fullTitle: 'Como Resolver Questões da HP-12C em Concursos Bancários — Estratégia',
            searchQuery: 'Como Resolver Questões da HP 12C em Concursos Bancários Estratégia'
          },
          {
            title: 'Guilherme Neves',
            fullTitle: 'Noções de HP-12C — Teclas Financeiras e Questões — Prof. Guilherme Neves',
            searchQuery: 'Noções de HP 12C Teclas Financeiras e Questões Guilherme Neves'
          }
        ],
        subtopics: [
          'Pilhas operacionais (ENTER) e teclas financeiras básicas (n, i, PV, PMT, FV)',
          'Convenção de sinais (tecla CHS) e modos BEGIN / END',
          'Resolução de questões de prova interpretando sequências de teclas da HP-12C'
        ]
      }
    ]
  }
];

/* --- [Seção] Normalização dos Subtópicos com IDs Únicos --- */
const SUBJECTS_DATA = RAW_SUBJECTS_DATA.map((subject) => ({
  ...subject,
  topics: subject.topics.map((topic) => ({
    ...topic,
    subtopics: topic.subtopics.map((text, index) => ({
      id: `${topic.id}-s${index + 1}`,
      text
    }))
  }))
}));

/* === [CAPÍTULO] ESTADO DA APLICAÇÃO === */

const appState = {
  currentRoute: 'hub',
  subjectFilter: 'todas',
  trailFocus: 'todos',
  simultaneousCount: 3,
  showFullQueue: false,
  showCompletedSection: false,
  sessionQuote: '',
  completedSubtopics: new Set(),
  celebratedMilestones: new Set(),
  celebratedExams: new Set(),
  expandedSubjects: new Set(),
  expandedTopics: new Set(),
  chartInstance: null
};

/* === [CAPÍTULO] PERSISTÊNCIA, HELPERS E ROTEAMENTO === */

/* --- [Seção] Carregar e Salvar Estado no localStorage --- */
function loadStateFromStorage() {
  try {
    const savedV2 = localStorage.getItem(STORAGE_KEYS.COMPLETED_SUBTOPICS);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      if (Array.isArray(parsed)) {
        appState.completedSubtopics = new Set(parsed);
      }
    } else {
      const legacy = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEGACY_COMPLETED) || '[]');
      if (Array.isArray(legacy) && legacy.length > 0) {
        const legacySet = new Set(legacy);
        SUBJECTS_DATA.forEach((subject) => {
          subject.topics.forEach((topic) => {
            if (legacySet.has(topic.id)) {
              topic.subtopics.forEach((sub) => appState.completedSubtopics.add(sub.id));
            }
          });
        });
        saveCompletedToStorage();
      }
    }

    const savedSim = parseInt(localStorage.getItem(STORAGE_KEYS.SIMULTANEOUS), 10);
    if (!Number.isNaN(savedSim) && savedSim >= 1 && savedSim <= 5) {
      appState.simultaneousCount = savedSim;
    }

    const savedFocus = localStorage.getItem(STORAGE_KEYS.TRAIL_FOCUS);
    if (savedFocus && TRAIL_FOCUS_PROFILES[savedFocus]) {
      appState.trailFocus = savedFocus;
    }

    const savedMilestones = JSON.parse(localStorage.getItem(STORAGE_KEYS.CELEBRATED_MILESTONES) || '[]');
    if (Array.isArray(savedMilestones)) {
      appState.celebratedMilestones = new Set(savedMilestones);
    }

    const savedExams = JSON.parse(localStorage.getItem(STORAGE_KEYS.CELEBRATED_EXAMS) || '[]');
    if (Array.isArray(savedExams)) {
      appState.celebratedExams = new Set(savedExams);
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme, false);
    }
  } catch (error) {
    console.error('Erro ao ler localStorage:', error);
  }
}

function saveCompletedToStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.COMPLETED_SUBTOPICS,
      JSON.stringify(Array.from(appState.completedSubtopics))
    );
  } catch (error) {
    console.error('Erro ao salvar progresso:', error);
  }
}

function saveCelebrationsToStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.CELEBRATED_MILESTONES,
      JSON.stringify(Array.from(appState.celebratedMilestones))
    );
    localStorage.setItem(
      STORAGE_KEYS.CELEBRATED_EXAMS,
      JSON.stringify(Array.from(appState.celebratedExams))
    );
  } catch (error) {
    console.error('Erro ao salvar marcos:', error);
  }
}

function savePreferencesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.SIMULTANEOUS, String(appState.simultaneousCount));
    localStorage.setItem(STORAGE_KEYS.TRAIL_FOCUS, appState.trailFocus);
  } catch (error) {
    console.error('Erro ao salvar preferências:', error);
  }
}

/* --- [Seção] Seleção de Frase Motivacional --- */
function getMotivationalQuote(overallPercent) {
  let pool = MOTIVATIONAL_QUOTES.mid;

  if (overallPercent === 100) {
    pool = MOTIVATIONAL_QUOTES.done;
  } else if (overallPercent === 0) {
    pool = [...MOTIVATIONAL_QUOTES.start, ...MOTIVATIONAL_QUOTES.mid.slice(0, 2)];
  } else if (overallPercent >= 50) {
    pool = [...MOTIVATIONAL_QUOTES.high, ...MOTIVATIONAL_QUOTES.mid];
  }

  let lastQuote = '';
  try {
    lastQuote = sessionStorage.getItem(STORAGE_KEYS.LAST_QUOTE) || '';
  } catch (error) {
    lastQuote = '';
  }

  const candidates = pool.length > 1 ? pool.filter((q) => q !== lastQuote) : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  try {
    sessionStorage.setItem(STORAGE_KEYS.LAST_QUOTE, chosen);
  } catch (error) {
    console.error('Erro ao salvar última frase:', error);
  }

  return chosen;
}

function initMotivationalQuote() {
  const stats = getProgressStats(getActiveFocusSubjectIds());
  const chosen = getMotivationalQuote(stats.overallPercent);
  appState.sessionQuote = chosen;

  const quoteEl = document.getElementById('hubQuote');
  if (quoteEl) {
    quoteEl.textContent = chosen;
  }
}

/* --- [Seção] Seleção do Avatar do Hub --- */
function initHubAvatar() {
  const avatarEl = document.getElementById('hubAvatarImg');
  if (!avatarEl) return;

  const stats = getProgressStats(getActiveFocusSubjectIds());
  if (stats.overallPercent === 100) {
    avatarEl.src = AVATAR_IMAGES.celebration;
    return;
  }

  const routinePool = [
    AVATAR_IMAGES.coffee,
    AVATAR_IMAGES.studying,
    AVATAR_IMAGES.studyingNotebook,
    AVATAR_IMAGES.glasses,
    AVATAR_IMAGES.ok,
    AVATAR_IMAGES.eureka
  ];

  let lastAvatar = '';
  try {
    lastAvatar = sessionStorage.getItem(STORAGE_KEYS.LAST_AVATAR) || '';
  } catch (error) {
    lastAvatar = '';
  }

  const candidates = routinePool.filter((src) => src !== lastAvatar);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || AVATAR_IMAGES.coffee;
  avatarEl.src = chosen;

  try {
    sessionStorage.setItem(STORAGE_KEYS.LAST_AVATAR, chosen);
  } catch (error) {
    console.error('Erro ao salvar último avatar:', error);
  }
}

function syncHubAvatarState() {
  const avatarEl = document.getElementById('hubAvatarImg');
  if (!avatarEl) return;

  const stats = getProgressStats(getActiveFocusSubjectIds());
  if (stats.overallPercent === 100) {
    avatarEl.src = AVATAR_IMAGES.celebration;
  }
}

/* --- [Seção] Auxiliares de Foco, Tópicos e Subtópicos --- */
function getActiveFocusSubjectIds() {
  const profile = TRAIL_FOCUS_PROFILES[appState.trailFocus] || TRAIL_FOCUS_PROFILES.todos;
  return profile.subjectIds;
}

function getTopicStatus(topic) {
  const total = topic.subtopics.length;
  const done = topic.subtopics.filter((s) => appState.completedSubtopics.has(s.id)).length;
  return {
    total,
    done,
    isCompleted: total > 0 && done === total
  };
}

function findTopicById(topicId) {
  for (const subject of SUBJECTS_DATA) {
    const found = subject.topics.find((t) => t.id === topicId);
    if (found) {
      return { topic: found, subject };
    }
  }
  return null;
}

function findSubtopicOwner(subtopicId) {
  for (const subject of SUBJECTS_DATA) {
    for (const topic of subject.topics) {
      if (topic.subtopics.some((s) => s.id === subtopicId)) {
        return { subject, topic };
      }
    }
  }
  return null;
}

function buildYouTubeSearchUrl(topic) {
  const term = topic.youtubeQuery || `${topic.title} concurso aula completa`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(term)}&sp=EgIYAg%3D%3D`;
}

function buildLessonUrl(lesson) {
  if (lesson.url) {
    return lesson.url;
  }
  const term = lesson.searchQuery || lesson.fullTitle || lesson.title;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(term)}&sp=EgIYAg%3D%3D`;
}

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* --- [Seção] Medidor Visual de Aderência --- */
function renderAdherenceMeter(count, total) {
  const dotsHtml = Array.from({ length: total }, (_, idx) => {
    const filled = idx < count;
    return `<span class="adherence-dot ${filled ? 'adherence-dot--filled' : ''}"></span>`;
  }).join('');

  return `
    <div class="adherence-meter" title="${count} de ${total} matérias do plano">
      <span class="adherence-dots" aria-hidden="true">${dotsHtml}</span>
      <span class="adherence-label">${count}/${total}</span>
    </div>
  `;
}

/* --- [Seção] Gerenciamento de Tema Claro / Escuro --- */
function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute('data-theme', theme);

  document.querySelectorAll('#themeSelector .segmented-control__btn').forEach((btn) => {
    const isActive = btn.dataset.themeValue === theme;
    btn.classList.toggle('segmented-control__btn--active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Erro ao salvar tema:', error);
    }
  }

  if (appState.currentRoute === 'concursos') {
    renderIncidenceChart();
  }
}

/* --- [Seção] Reset de Rolagem e Transição GSAP --- */
function resetScrollPosition() {
  const mainArea = document.getElementById('mainArea');
  if (mainArea) {
    mainArea.scrollTop = 0;
  }
  window.scrollTo(0, 0);
}

function animateViewEntrance(element) {
  if (!element || typeof gsap === 'undefined') return;
  gsap.killTweensOf(element);
  gsap.fromTo(
    element,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' }
  );
}

/* --- [Seção] Roteador SPA --- */
function navigateTo(route) {
  appState.currentRoute = route;

  const views = {
    hub: document.getElementById('viewHub'),
    trilha: document.getElementById('viewTrilha'),
    topicos: document.getElementById('viewTopicos'),
    progresso: document.getElementById('viewProgresso'),
    concursos: document.getElementById('viewConcursos'),
    ajustes: document.getElementById('viewAjustes')
  };

  Object.entries(views).forEach(([key, el]) => {
    if (el) {
      el.hidden = key !== route;
    }
  });

  const appHeader = document.getElementById('appHeader');
  const headerViewTitle = document.getElementById('headerViewTitle');
  const mobileBottomNav = document.getElementById('mobileBottomNav');

  const routeTitles = {
    trilha: 'Trilha',
    topicos: 'Matérias',
    progresso: 'Progresso',
    concursos: 'Concursos',
    ajustes: 'Ajustes'
  };

  if (route === 'hub') {
    if (appHeader) appHeader.hidden = true;
    if (mobileBottomNav) mobileBottomNav.hidden = true;
    updateAllProgressIndicators();
    updateHubSpotlight();
    syncHubAvatarState();
  } else {
    if (appHeader) appHeader.hidden = false;
    if (mobileBottomNav) mobileBottomNav.hidden = false;
    if (headerViewTitle) headerViewTitle.textContent = routeTitles[route] || 'Guia de Estudos';
  }

  document.querySelectorAll('.header__tab-btn').forEach((btn) => {
    btn.classList.toggle('header__tab-btn--active', btn.dataset.route === route);
  });

  document.querySelectorAll('.header__settings-btn').forEach((btn) => {
    btn.classList.toggle('header__settings-btn--active', route === 'ajustes');
  });

  document.querySelectorAll('.mobile-nav__item').forEach((btn) => {
    btn.classList.toggle('mobile-nav__item--active', btn.dataset.route === route);
  });

  if (route === 'concursos') {
    renderConcursosView();
  } else if (route === 'topicos') {
    renderTopicosView();
  } else if (route === 'progresso') {
    renderProgressoView();
  } else if (route === 'ajustes') {
    renderAjustesView();
  } else if (route === 'trilha') {
    renderTrilhaView();
  }

  resetScrollPosition();
  animateViewEntrance(views[route]);
}

/* === [CAPÍTULO] PROGRESSO, TRILHA E ALTERNÂNCIA DE CHECKLIST === */

/* --- [Seção] Estatísticas Globais e por Foco Ativo (Por Subtópico) --- */
function getProgressStats(subjectIdsFilter = null) {
  let totalSubtopics = 0;
  let completedSubtopics = 0;
  let totalTopics = 0;
  let completedTopics = 0;

  const targetSubjects = subjectIdsFilter
    ? SUBJECTS_DATA.filter((s) => subjectIdsFilter.includes(s.id))
    : SUBJECTS_DATA;

  const perSubject = targetSubjects.map((subject) => {
    let subTotal = 0;
    let subDone = 0;
    let topicsTotal = subject.topics.length;
    let topicsDone = 0;
    let nextTopicTitle = null;

    const orderedTopics = [...subject.topics].sort((a, b) => a.order - b.order);

    orderedTopics.forEach((topic) => {
      const status = getTopicStatus(topic);
      subTotal += status.total;
      subDone += status.done;
      totalTopics += 1;
      if (status.isCompleted) {
        completedTopics += 1;
        topicsDone += 1;
      } else if (!nextTopicTitle) {
        nextTopicTitle = topic.title;
      }
    });

    totalSubtopics += subTotal;
    completedSubtopics += subDone;

    return {
      id: subject.id,
      name: subject.name,
      shortName: subject.shortName,
      icon: subject.icon,
      incidenceLabel: subject.incidenceLabel,
      total: subTotal,
      done: subDone,
      topicsTotal,
      topicsDone,
      nextTopicTitle,
      percent: subTotal > 0 ? Math.round((subDone / subTotal) * 100) : 0
    };
  });

  const overallPercent =
    totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0;

  return {
    totalSubtopics,
    completedSubtopics,
    totalTopics,
    completedTopics,
    overallPercent,
    perSubject
  };
}

function updateAllProgressIndicators() {
  const focusIds = getActiveFocusSubjectIds();
  const focusProfile = TRAIL_FOCUS_PROFILES[appState.trailFocus] || TRAIL_FOCUS_PROFILES.todos;
  const stats = getProgressStats(focusIds);
  const fullStats = getProgressStats();

  // Progresso no Hub
  const hubProgressTitle = document.getElementById('hubProgressTitle');
  const hubProgressText = document.getElementById('hubProgressText');
  const hubProgressFill = document.getElementById('hubProgressFill');
  const hubProgressBar = document.getElementById('hubProgressBar');

  if (hubProgressTitle) {
    hubProgressTitle.textContent =
      appState.trailFocus === 'todos'
        ? 'Seu progresso'
        : `Seu progresso (${focusProfile.label})`;
  }
  if (hubProgressText) {
    hubProgressText.textContent = `${stats.overallPercent}% (${stats.completedSubtopics} de ${stats.totalSubtopics} tópicos)`;
  }
  if (hubProgressFill) {
    hubProgressFill.style.width = `${stats.overallPercent}%`;
    hubProgressFill.classList.toggle('progress-bar__fill--done', stats.overallPercent === 100);
  }
  if (hubProgressBar) {
    hubProgressBar.setAttribute('aria-valuenow', String(stats.overallPercent));
  }

  document.querySelectorAll('.hub__milestone').forEach((el) => {
    const target = parseInt(el.dataset.milestone, 10);
    el.classList.toggle('hub__milestone--reached', stats.overallPercent >= target);
  });

  const hubTrilhaMeta = document.getElementById('hubTrilhaMeta');
  const hubTopicosMeta = document.getElementById('hubTopicosMeta');
  const hubProgressoMeta = document.getElementById('hubProgressoMeta');
  const remainingTopics = stats.totalTopics - stats.completedTopics;

  if (hubTrilhaMeta) {
    hubTrilhaMeta.textContent =
      remainingTopics === 0 ? 'Tudo concluído!' : `Faltam ${remainingTopics} temas`;
  }
  if (hubTopicosMeta) {
    hubTopicosMeta.textContent = `${SUBJECTS_DATA.length} matérias • ${fullStats.totalSubtopics} tópicos`;
  }
  if (hubProgressoMeta) {
    hubProgressoMeta.textContent = `${stats.overallPercent}% concluído`;
  }

  // Progresso na View Progresso
  const progressoTitle = document.getElementById('progressoOverallTitle');
  const progressoCaption = document.getElementById('progressoOverallCaption');
  const progressoPercent = document.getElementById('progressoOverallPercent');
  const progressoFill = document.getElementById('progressoOverallFill');
  const progressoBar = document.getElementById('progressoOverallBar');

  if (progressoTitle) {
    progressoTitle.textContent =
      appState.trailFocus === 'todos'
        ? 'Progresso Total'
        : `Progresso (${focusProfile.label})`;
  }
  if (progressoCaption) {
    progressoCaption.textContent = `${stats.completedSubtopics} de ${stats.totalSubtopics} tópicos • ${stats.completedTopics} de ${stats.totalTopics} temas concluídos`;
  }
  if (progressoPercent) {
    progressoPercent.textContent = `${stats.overallPercent}%`;
  }
  if (progressoFill) {
    progressoFill.style.width = `${stats.overallPercent}%`;
    progressoFill.classList.toggle('progress-bar__fill--done', stats.overallPercent === 100);
  }
  if (progressoBar) {
    progressoBar.setAttribute('aria-valuenow', String(stats.overallPercent));
  }

  const grid = document.getElementById('subjectProgressGrid');
  if (grid) {
    grid.innerHTML = stats.perSubject
      .map((sub) => {
        const isDone = sub.percent === 100;
        const nextHtml = sub.nextTopicTitle
          ? `<span class="subject-progress-card__next-label">Próximo:</span> ${sub.nextTopicTitle}`
          : `<span class="subject-progress-card__next-label">Matéria 100% concluída!</span>`;

        return `
          <article class="subject-progress-card ${isDone ? 'subject-progress-card--done' : ''}" data-subject-color="${sub.id}">
            <div class="subject-progress-card__top">
              <div class="subject-progress-card__lead">
                <div class="subject-progress-card__icon" aria-hidden="true">
                  <i class="${sub.icon}"></i>
                </div>
                <div class="subject-progress-card__title-wrap">
                  <h4 class="subject-progress-card__title">${sub.name}</h4>
                  <p class="subject-progress-card__incidence">${sub.incidenceLabel}</p>
                </div>
              </div>
              <span class="subject-progress-card__percent">${sub.percent}%</span>
            </div>

            <div class="subject-progress-card__bar-group">
              <div class="progress-bar progress-bar--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${sub.percent}">
                <div class="progress-bar__fill ${isDone ? 'progress-bar__fill--done' : 'progress-bar__fill--subject'}" style="width: ${sub.percent}%"></div>
              </div>
              <div class="subject-progress-card__stats">
                <span>${sub.topicsDone} de ${sub.topicsTotal} temas</span>
                <span>${sub.done} de ${sub.total} tópicos</span>
              </div>
            </div>

            <p class="subject-progress-card__next" title="${escapeHtmlAttr(sub.nextTopicTitle || 'Concluída')}">
              ${nextHtml}
            </p>
          </article>
        `;
      })
      .join('');
  }
}

/* --- [Seção] Cartão de Ação Direta no Hub (Próximo Tema) --- */
function updateHubSpotlight() {
  const focusIds = getActiveFocusSubjectIds();
  const focusProfile = TRAIL_FOCUS_PROFILES[appState.trailFocus] || TRAIL_FOCUS_PROFILES.todos;
  const trail = buildSequentialTrail(appState.simultaneousCount, focusIds);
  const nextItem = trail.find((item) => !item.isCompleted) || null;

  const cardEl = document.getElementById('hubNextStepCard');
  const eyebrowEl = document.getElementById('hubNextEyebrow');
  const subjectEl = document.getElementById('hubNextSubject');
  const dotsEl = document.getElementById('hubNextDots');
  const subCountEl = document.getElementById('hubNextSubCount');
  const titleEl = document.getElementById('hubNextTitle');
  const btnEl = document.getElementById('btnHubStartNext');

  if (!cardEl || !eyebrowEl || !subjectEl || !dotsEl || !subCountEl || !titleEl || !btnEl) return;

  if (!nextItem) {
    cardEl.removeAttribute('data-subject-color');
    cardEl.classList.add('next-step-spotlight--done');
    eyebrowEl.textContent =
      appState.trailFocus === 'todos' ? 'Jornada finalizada' : focusProfile.label;
    subjectEl.className = 'badge badge--spotlight-subject';
    subjectEl.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> 100% Concluído';
    dotsEl.innerHTML = '';
    subCountEl.textContent = 'Todas as etapas feitas';
    titleEl.textContent = 'Parabéns, Camila! Você completou todo a trilha de estudo.';
    btnEl.innerHTML = '<span>Revisar Trilha</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    return;
  }

  cardEl.classList.remove('next-step-spotlight--done');
  cardEl.setAttribute('data-subject-color', nextItem.subjectId);

  const stepLabel = `Passo #${String(nextItem.sequenceNumber).padStart(2, '0')}`;
  eyebrowEl.textContent =
    appState.trailFocus === 'todos'
      ? `Próximo passo • ${stepLabel}`
      : `${focusProfile.label} • ${stepLabel}`;

  subjectEl.className = 'badge badge--spotlight-subject';
  subjectEl.innerHTML = `<i class="${nextItem.subjectIcon}" aria-hidden="true"></i> ${nextItem.subjectShortName}`;

  dotsEl.innerHTML = Array.from({ length: nextItem.totalCount }, (_, idx) => {
    const filled = idx < nextItem.doneCount ? 'spotlight-dot--filled' : '';
    return `<span class="spotlight-dot ${filled}"></span>`;
  }).join('');

  subCountEl.textContent = `${nextItem.doneCount} de ${nextItem.totalCount} tópicos`;
  titleEl.textContent = nextItem.title;
  btnEl.innerHTML = '<span>Estudar Agora</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
}

/* --- [Seção] Gerador Dinâmico da Fila Ordenada --- */
function buildSequentialTrail(maxSimultaneous, subjectIdsFilter = null) {
  const allowedIds = subjectIdsFilter || getActiveFocusSubjectIds();
  const orderedSubjects = SUBJECTS_DATA
    .filter((sub) => allowedIds.includes(sub.id))
    .sort((a, b) => a.priority - b.priority);

  const queues = orderedSubjects.map((sub) => ({
    subject: sub,
    pending: [...sub.topics].sort((a, b) => a.order - b.order)
  }));

  const sequence = [];

  while (queues.some((q) => q.pending.length > 0)) {
    const activeBatch = queues.filter((q) => q.pending.length > 0).slice(0, maxSimultaneous);

    activeBatch.forEach((slot) => {
      const nextTopic = slot.pending.shift();
      if (nextTopic) {
        sequence.push({
          ...nextTopic,
          subjectId: slot.subject.id,
          subjectName: slot.subject.name,
          subjectShortName: slot.subject.shortName,
          subjectIcon: slot.subject.icon
        });
      }
    });
  }

  return sequence.map((item, idx) => {
    const status = getTopicStatus(item);
    return {
      ...item,
      sequenceNumber: idx + 1,
      doneCount: status.done,
      totalCount: status.total,
      isCompleted: status.isCompleted
    };
  });
}

/* --- [Seção] Cálculo de Progresso por Concurso --- */
function getExamProgressStats(examId) {
  const examSubjectIds = MATRIX_COLUMNS
    .filter((col) => col.map[examId])
    .map((col) => col.subjectId);

  let total = 0;
  let done = 0;

  SUBJECTS_DATA.forEach((subject) => {
    if (!examSubjectIds.includes(subject.id)) return;
    subject.topics.forEach((topic) => {
      const st = getTopicStatus(topic);
      total += st.total;
      done += st.done;
    });
  });

  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return {
    total,
    done,
    percent,
    isDone: total > 0 && done === total
  };
}

/* --- [Seção] Feedback e Celebração de Marcos (10%, 25%, 50%, 75%, 100%) --- */
function handleStudyCelebrations(subject, wasTopicCompleted, isTopicCompletedNow) {
  const stats = getProgressStats(getActiveFocusSubjectIds());
  const milestones = [10, 25, 50, 75, 100];
  let highestNewMilestone = null;

  milestones.forEach((m) => {
    if (stats.overallPercent >= m && !appState.celebratedMilestones.has(m)) {
      appState.celebratedMilestones.add(m);
      highestNewMilestone = m;
    }
  });

  const newlyCompletedExams = [];
  CONCURSOS_LIST.forEach((exam) => {
    const examStats = getExamProgressStats(exam.id);
    if (examStats.isDone && !appState.celebratedExams.has(exam.id)) {
      appState.celebratedExams.add(exam.id);
      newlyCompletedExams.push(exam.name);
    }
  });

  if (highestNewMilestone !== null || newlyCompletedExams.length > 0) {
    saveCelebrationsToStorage();
  }

  if (typeof Swal === 'undefined') return;

  if (highestNewMilestone !== null) {
    const milestoneMessages = {
      10: {
        title: '10% concluídos!',
        text: 'Que bom que você começou a pegar o ritmo de estudo. A Camila do futuro ficará muito feliz!',
        avatar: AVATAR_IMAGES.ok
      },
      25: {
        title: '25% concluídos!',
        text: 'Que beleza! Um quarto do caminho já foi vencido. Parabéns pelo seu esforço, Camila!',
        avatar: AVATAR_IMAGES.ok
      },
      50: {
        title: 'Metade da jornada (50%)!',
        text: 'Uau, Camila! Você já superou a metade do seu plano de estudos. Continue firme!',
        avatar: AVATAR_IMAGES.eureka
      },
      75: {
        title: '75% — Reta final!',
        text: 'Falta só um quarto da trilha de estudo, Camila. Sua constância está fazendo diferença!',
        avatar: AVATAR_IMAGES.glasses
      },
      100: {
        title: '100% concluído!',
        text: 'Parabéns, Camila! Que incrível! Você completou TODO o planejamento desta trilha de estudo.',
        avatar: AVATAR_IMAGES.celebration
      }
    };

    const msg = milestoneMessages[highestNewMilestone];
    const extraExam =
      newlyCompletedExams.length > 0
        ? ` Você também fechou 100% da base para: ${newlyCompletedExams.join(', ')}.`
        : '';

    Swal.fire({
      title: msg.title,
      text: msg.text + extraExam,
      imageUrl: msg.avatar,
      imageWidth: 150,
      imageHeight: 150,
      imageAlt: 'Camila comemorando conquista',
      customClass: { image: 'swal-camila-img' },
      confirmButtonText: 'Continuar',
      confirmButtonColor: '#1D5FD6'
    });
    return;
  }

  if (newlyCompletedExams.length > 0) {
    Swal.fire({
      title: `Base de ${newlyCompletedExams.join(', ')} 100% coberta!`,
      text: 'Você concluiu todas as matérias do plano que caem neste concurso.',
      imageUrl: AVATAR_IMAGES.celebration,
      imageWidth: 150,
      imageHeight: 150,
      imageAlt: 'Camila comemorando conquista',
      customClass: { image: 'swal-camila-img' },
      confirmButtonText: 'Muito bom!',
      confirmButtonColor: '#0E8A72'
    });
    return;
  }

  if (!wasTopicCompleted && isTopicCompletedNow) {
    const subjectStat = stats.perSubject.find((s) => s.id === subject.id);
    const title =
      subjectStat && subjectStat.percent === 100
        ? `${subject.shortName} 100% concluída!`
        : `Tema de ${subject.shortName} concluído!`;

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title,
      text: getMotivationalQuote(stats.overallPercent),
      showConfirmButton: false,
      timer: 3200,
      timerProgressBar: true
    });
  }
}

/* --- [Seção] Alternância de Subtópico Individual ou Tópico Inteiro --- */
function toggleSubtopicCompletion(subtopicId) {
  const owner = findSubtopicOwner(subtopicId);
  if (!owner) return;

  const wasMarked = appState.completedSubtopics.has(subtopicId);
  const wasTopicCompleted = getTopicStatus(owner.topic).isCompleted;

  if (wasMarked) {
    appState.completedSubtopics.delete(subtopicId);
  } else {
    appState.completedSubtopics.add(subtopicId);
  }

  saveCompletedToStorage();
  updateAllProgressIndicators();
  updateHubSpotlight();

  if (!wasMarked) {
    const isTopicCompletedNow = getTopicStatus(owner.topic).isCompleted;
    handleStudyCelebrations(owner.subject, wasTopicCompleted, isTopicCompletedNow);
  }

  refreshActiveRoute();
}

function toggleWholeTopicCompletion(topicId) {
  const found = findTopicById(topicId);
  if (!found) return;

  const { topic, subject } = found;
  const { isCompleted } = getTopicStatus(topic);

  if (isCompleted) {
    topic.subtopics.forEach((sub) => appState.completedSubtopics.delete(sub.id));
  } else {
    topic.subtopics.forEach((sub) => appState.completedSubtopics.add(sub.id));
  }

  saveCompletedToStorage();
  updateAllProgressIndicators();
  updateHubSpotlight();

  if (!isCompleted) {
    handleStudyCelebrations(subject, false, true);
  }

  refreshActiveRoute();
}

function refreshActiveRoute() {
  if (appState.currentRoute === 'topicos') {
    renderTopicosView();
  } else if (appState.currentRoute === 'trilha') {
    renderTrilhaView();
  } else if (appState.currentRoute === 'progresso') {
    renderProgressoView();
  }
}

/* --- [Seção] Renderizador Compartilhado de Cartão de Tópico Expansível --- */
function renderExpandableTopicCard(topic, options = {}) {
  const {
    subjectId,
    subjectShortName,
    subjectIcon,
    sequenceLabel,
    isSpotlight = false,
    forceExpanded = false
  } = options;

  const status = getTopicStatus(topic);
  const isOpen = forceExpanded || appState.expandedTopics.has(topic.id);
  const safeTopicTitleAttr = escapeHtmlAttr(topic.title);

  const cardClasses = [
    'topic-card',
    isSpotlight ? 'topic-card--spotlight' : '',
    status.isCompleted ? 'topic-card--completed' : '',
    isOpen ? 'topic-card--open' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const subtopicsHtml = topic.subtopics
    .map((sub) => {
      const isDone = appState.completedSubtopics.has(sub.id);
      return `
        <li class="subtopic-item ${isDone ? 'subtopic-item--done' : ''}">
          <button
            type="button"
            class="subtopic-checkbox-btn"
            data-toggle-subtopic="${sub.id}"
            aria-pressed="${isDone}"
          >
            <span class="subtopic-checkbox-btn__box" aria-hidden="true">
              ${isDone ? '<i class="fa-solid fa-check"></i>' : ''}
            </span>
            <span class="subtopic-item__text">${sub.text}</span>
          </button>
        </li>
      `;
    })
    .join('');

  const tecHintHtml = topic.tecHint
    ? `
      <div class="topic-tec-hint" ${isOpen ? '' : 'hidden'}>
        <span class="topic-tec-hint__label">No Tec Concursos:</span>
        <span class="topic-tec-hint__path">${topic.tecHint}</span>
      </div>
    `
    : '';

  const topicLessons = Array.isArray(topic.lessons) ? topic.lessons.slice(0, 3) : [];
  const lessonLinksHtml = topicLessons
    .map(
      (lesson, idx) => `
        <a
          href="${buildLessonUrl(lesson)}"
          target="_blank"
          rel="noopener noreferrer"
          class="topic-lesson-link ${idx > 0 ? 'topic-lesson-link--alt' : ''}"
          title="${escapeHtmlAttr(lesson.fullTitle || lesson.title || `Aula ${idx + 1}`)}"
        >
          <i class="fa-solid fa-play" aria-hidden="true"></i>
          <span>${lesson.title || `Aula ${idx + 1}`}</span>
        </a>
      `
    )
    .join('');

  const searchLabel = topicLessons.length > 0 ? 'Outras aulas (+20 min)' : 'Buscar aulas (+20 min)';
  const lessonsBarHtml = `
    <div class="topic-lessons" ${isOpen ? '' : 'hidden'}>
      <span class="topic-lessons__label">Aulas:</span>
      ${lessonLinksHtml}
      <a
        href="${buildYouTubeSearchUrl(topic)}"
        target="_blank"
        rel="noopener noreferrer"
        class="topic-lesson-search"
      >
        <span>${searchLabel}</span>
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>
    </div>
  `;

  const subjectBadgeHtml = subjectShortName
    ? `<span class="badge badge--subject" data-subject-color="${subjectId}">
         <i class="${subjectIcon}" aria-hidden="true"></i>
         ${subjectShortName}
       </span>`
    : '';

  const mainToggleAttrs = isSpotlight
    ? ''
    : `role="button" tabindex="0" data-toggle-topic="${topic.id}" aria-expanded="${isOpen}"`;

  const progressPillHtml = isSpotlight
    ? ''
    : `<span class="topic-card__progress-pill">${status.done}/${status.total} tópicos</span>`;

  const expandControlHtml = isSpotlight
    ? ''
    : `
      <div class="topic-card__actions">
        ${progressPillHtml}
        <button
          type="button"
          class="topic-card__expand-btn"
          data-toggle-topic="${topic.id}"
          aria-expanded="${isOpen}"
          aria-label="${isOpen ? 'Recolher' : 'Expandir'} roteiro de ${safeTopicTitleAttr}"
        >
          <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>
      </div>
    `;

  return `
    <article class="${cardClasses}" data-subject-color="${subjectId}">
      <div class="topic-card__top">
        <button
          type="button"
          class="check-btn ${status.isCompleted ? 'check-btn--done' : ''}"
          data-toggle-topic-all="${topic.id}"
          aria-pressed="${status.isCompleted}"
          title="${status.isCompleted ? 'Desmarcar tema completo' : 'Marcar tema completo'}"
          aria-label="${status.isCompleted ? 'Desmarcar' : 'Concluir'} ${safeTopicTitleAttr}"
        >
          <span class="check-btn__box" aria-hidden="true">
            ${status.isCompleted ? '<i class="fa-solid fa-check"></i>' : ''}
          </span>
        </button>

        <div class="topic-card__main" ${mainToggleAttrs}>
          <div class="topic-card__inline-row">
            <span class="topic-card__seq">${sequenceLabel}</span>
            ${subjectBadgeHtml}
            <h4 class="topic-card__title">${topic.title}</h4>
          </div>
        </div>

        ${expandControlHtml}
      </div>

      <ul class="subtopic-list" ${isOpen ? '' : 'hidden'}>
        ${subtopicsHtml}
      </ul>
      ${tecHintHtml}
      ${lessonsBarHtml}
    </article>
  `;
}

/* === [CAPÍTULO] RENDERIZAÇÃO DA VIEW 1: TRILHA === */

function renderQueueListItems(items) {
  return items
    .map((item) => {
      if (appState.expandedTopics.has(item.id)) {
        return renderExpandableTopicCard(item, {
          subjectId: item.subjectId,
          subjectShortName: item.subjectShortName,
          subjectIcon: item.subjectIcon,
          sequenceLabel: `#${String(item.sequenceNumber).padStart(2, '0')}`
        });
      }

      const completedIconHtml = item.isCompleted
        ? '<i class="fa-solid fa-circle-check matrix-table__status--yes" aria-hidden="true"></i>'
        : '';

      return `
        <article
          class="queue-card ${item.isCompleted ? 'queue-card--completed' : ''}"
          data-subject-color="${item.subjectId}"
          role="button"
          tabindex="0"
          data-toggle-topic="${item.id}"
          aria-expanded="false"
        >
          <div class="queue-card__left">
            <span class="queue-card__seq">#${String(item.sequenceNumber).padStart(2, '0')}</span>
            <span class="badge badge--subject" data-subject-color="${item.subjectId}">
              <i class="${item.subjectIcon}" aria-hidden="true"></i>
              ${item.subjectShortName}
            </span>
            <h4 class="queue-card__title">${item.title}</h4>
          </div>
          <div class="queue-card__right">
            ${completedIconHtml}
            <span class="queue-card__subcount">${item.doneCount}/${item.totalCount} tópicos</span>
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTrilhaView() {
  const focusIds = getActiveFocusSubjectIds();
  const fullTrail = buildSequentialTrail(appState.simultaneousCount, focusIds);
  const pendingItems = fullTrail.filter((item) => !item.isCompleted);
  const completedItems = fullTrail.filter((item) => item.isCompleted);

  const nextItem = pendingItems.length > 0 ? pendingItems[0] : null;
  const queueItems = nextItem ? pendingItems.slice(1) : [];

  const nextContainer = document.getElementById('trilhaNextCardContainer');
  const queueSection = document.getElementById('trilhaQueueSection');
  const queueHeading = document.getElementById('trilhaQueueHeading');
  const queueList = document.getElementById('trilhaQueueList');
  const btnToggleFullQueue = document.getElementById('btnToggleFullQueue');

  const completedSection = document.getElementById('trilhaCompletedSection');
  const completedHeading = document.getElementById('trilhaCompletedHeading');
  const btnToggleCompleted = document.getElementById('btnToggleCompletedSection');
  const completedList = document.getElementById('trilhaCompletedList');

  if (!nextContainer || !queueSection || !queueList || !btnToggleFullQueue) return;

  if (!nextItem) {
    nextContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon"><i class="fa-solid fa-trophy" aria-hidden="true"></i></div>
        <h3 class="empty-state__title">Parabéns, Camila! Tudo concluído.</h3>
        <p>Você finalizou 100% dos tópicos deste foco. Acesse Ajustes se quiser recomeçar ou trocar o foco da trilha.</p>
      </div>
    `;
    queueSection.hidden = true;
  } else {
    nextContainer.innerHTML = renderExpandableTopicCard(nextItem, {
      subjectId: nextItem.subjectId,
      subjectShortName: nextItem.subjectShortName,
      subjectIcon: nextItem.subjectIcon,
      sequenceLabel: `#${String(nextItem.sequenceNumber).padStart(2, '0')}`,
      isSpotlight: true,
      forceExpanded: true
    });

    if (queueItems.length === 0) {
      queueSection.hidden = true;
    } else {
      queueSection.hidden = false;

      if (queueItems.length > 5) {
        btnToggleFullQueue.hidden = false;
        btnToggleFullQueue.textContent = appState.showFullQueue
          ? 'Mostrar só 5'
          : `Ver fila completa (${queueItems.length})`;
      } else {
        btnToggleFullQueue.hidden = true;
      }

      const visibleQueue = appState.showFullQueue ? queueItems : queueItems.slice(0, 5);

      if (queueHeading) {
        queueHeading.textContent = appState.showFullQueue
          ? `Fila completa (${queueItems.length})`
          : 'Próximos na fila';
      }

      queueList.innerHTML = renderQueueListItems(visibleQueue);
    }
  }

  if (completedSection && completedHeading && btnToggleCompleted && completedList) {
    if (completedItems.length === 0) {
      completedSection.hidden = true;
      appState.showCompletedSection = false;
    } else {
      completedSection.hidden = false;
      completedHeading.textContent = `Concluídos (${completedItems.length})`;
      btnToggleCompleted.textContent = appState.showCompletedSection ? 'Ocultar' : 'Mostrar';
      btnToggleCompleted.setAttribute('aria-expanded', String(appState.showCompletedSection));
      completedList.hidden = !appState.showCompletedSection;

      if (appState.showCompletedSection) {
        completedList.innerHTML = renderQueueListItems(completedItems);
      } else {
        completedList.innerHTML = '';
      }
    }
  }
}

/* === [CAPÍTULO] RENDERIZAÇÃO DA VIEW 2: MATÉRIAS === */

function renderTopicosView() {
  renderSubjectPills();
  renderSubjectBlocks();
}

function renderSubjectPills() {
  const container = document.getElementById('subjectFilterPills');
  if (!container) return;

  const allPill = `
    <button type="button" class="subject-pill ${appState.subjectFilter === 'todas' ? 'subject-pill--active' : ''}" data-subject="todas">
      <span>Todas</span>
    </button>
  `;

  const subjectPills = SUBJECTS_DATA.map((s) => {
    const isActive = appState.subjectFilter === s.id;
    return `
      <button type="button" class="subject-pill ${isActive ? 'subject-pill--active' : ''}" data-subject="${s.id}" data-subject-color="${s.id}">
        <i class="${s.icon}" aria-hidden="true"></i>
        <span>${s.pillLabel}</span>
      </button>
    `;
  }).join('');

  container.innerHTML = allPill + subjectPills;
}

function renderSubjectBlocks() {
  const container = document.getElementById('subjectsContainer');
  if (!container) return;

  const visibleSubjects =
    appState.subjectFilter === 'todas'
      ? SUBJECTS_DATA
      : SUBJECTS_DATA.filter((s) => s.id === appState.subjectFilter);

  container.innerHTML = visibleSubjects
    .map((subject) => {
      let subTotal = 0;
      let subDone = 0;
      subject.topics.forEach((topic) => {
        const st = getTopicStatus(topic);
        subTotal += st.total;
        subDone += st.done;
      });

      const percent = subTotal > 0 ? Math.round((subDone / subTotal) * 100) : 0;
      const isOpen = appState.subjectFilter !== 'todas' || appState.expandedSubjects.has(subject.id);

      const topicsHtml = subject.topics
        .map((topic) =>
          renderExpandableTopicCard(topic, {
            subjectId: subject.id,
            sequenceLabel: `#${String(topic.order).padStart(2, '0')}`
          })
        )
        .join('');

      return `
        <article class="subject-block ${isOpen ? 'subject-block--open' : ''}" data-subject-color="${subject.id}">
          <button
            type="button"
            class="subject-block__header"
            data-toggle-accordion="${subject.id}"
            aria-expanded="${isOpen}"
          >
            <div class="subject-block__title-wrap">
              <div class="subject-block__icon" aria-hidden="true">
                <i class="${subject.icon}"></i>
              </div>
              <div>
                <h3 class="subject-block__title">${subject.name}</h3>
                <p class="subject-block__meta">${subject.incidenceLabel}</p>
              </div>
            </div>

            <div class="subject-block__right">
              <div class="subject-block__progress">
                <div class="subject-block__progress-label">
                  <span>${subDone === subTotal ? 'Concluída' : 'Avanço'}</span>
                  <span>${subDone}/${subTotal} (${percent}%)</span>
                </div>
                <div class="progress-bar progress-bar--sm">
                  <div class="progress-bar__fill ${percent === 100 ? 'progress-bar__fill--done' : 'progress-bar__fill--subject'}" style="width: ${percent}%"></div>
                </div>
              </div>
              <span class="subject-block__chevron" aria-hidden="true">
                <i class="fa-solid fa-chevron-down"></i>
              </span>
            </div>
          </button>

          <div class="subject-topics-list" ${isOpen ? '' : 'hidden'}>
            ${topicsHtml}
          </div>
        </article>
      `;
    })
    .join('');
}

/* === [CAPÍTULO] RENDERIZAÇÃO DAS VIEWS 3, 4 E 5: PROGRESSO, CONCURSOS E AJUSTES === */

function renderProgressoView() {
  updateAllProgressIndicators();
}

function renderAjustesView() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';

  document.querySelectorAll('#trailFocusSelector .segmented-control__btn').forEach((btn) => {
    const isActive = btn.dataset.focus === appState.trailFocus;
    btn.classList.toggle('segmented-control__btn--active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  document.querySelectorAll('#simultaneousSelector .segmented-control__btn').forEach((btn) => {
    const count = parseInt(btn.dataset.count, 10);
    const isActive = count === appState.simultaneousCount;
    btn.classList.toggle('segmented-control__btn--active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  document.querySelectorAll('#themeSelector .segmented-control__btn').forEach((btn) => {
    const isActive = btn.dataset.themeValue === currentTheme;
    btn.classList.toggle('segmented-control__btn--active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });
}

function renderConcursosView() {
  renderMatrixTable();
  renderMobileConcursosCards();
  renderConcursosReferences();
  renderIncidenceChart();
}

function renderMatrixTable() {
  const thead = document.getElementById('matrixTableHead');
  const tbody = document.getElementById('matrixTableBody');
  if (!thead || !tbody) return;

  thead.innerHTML = `
    <tr>
      <th>Concurso (DF)</th>
      ${MATRIX_COLUMNS.map((col) => `<th title="${col.subject}">${col.abbr}</th>`).join('')}
      <th>Vagas</th>
      <th>Seu avanço</th>
    </tr>
  `;

  tbody.innerHTML = CONCURSOS_LIST.map((c) => {
    const statusBadge =
      c.status === 'autorizado'
        ? `<span class="badge badge--success">${c.statusLabel}</span>`
        : '';

    const cells = MATRIX_COLUMNS.map((col) => {
      const hasSubject = col.map[c.id];
      const cellTitle = hasSubject
        ? `${col.subject} cai em ${c.name} (${c.ref})`
        : `${col.subject} não consta em ${c.name} (${c.ref})`;
      return hasSubject
        ? `<td title="${cellTitle}"><i class="fa-solid fa-circle-check matrix-table__status--yes" aria-label="Cai na prova"></i></td>`
        : `<td title="${cellTitle}"><i class="fa-solid fa-minus matrix-table__status--no" aria-label="Não cai"></i></td>`;
    }).join('');

    const examProg = getExamProgressStats(c.id);
    const progressCellHtml = examProg.isDone
      ? `<span class="badge badge--success">100%</span>`
      : `
        <div class="exam-progress-inline" title="${examProg.done} de ${examProg.total} tópicos das matérias deste edital">
          <div class="progress-bar progress-bar--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${examProg.percent}">
            <div class="progress-bar__fill" style="width: ${examProg.percent}%"></div>
          </div>
          <span class="exam-progress-inline__pct">${examProg.percent}%</span>
        </div>
      `;

    return `
      <tr class="${c.status === 'autorizado' ? 'matrix-table__row--autorizado' : ''}">
        <td title="${c.ref}">
          <div class="matrix-table__exam-name">
            <span>${c.name}</span>
            ${statusBadge}
          </div>
          <span class="matrix-table__exam-role">${c.role}</span>
        </td>
        ${cells}
        <td>${c.vagas}</td>
        <td class="matrix-table__progress-cell">${progressCellHtml}</td>
      </tr>
    `;
  }).join('');
}

function renderMobileConcursosCards() {
  const container = document.getElementById('mobileConcursosList');
  if (!container) return;

  container.innerHTML = CONCURSOS_LIST.map((c) => {
    const activeCols = MATRIX_COLUMNS.filter((col) => col.map[c.id]);
    const badgeClass = c.status === 'autorizado' ? 'badge--success' : 'badge--neutral';
    const examProg = getExamProgressStats(c.id);

    return `
      <article class="concurso-mobile-card">
        <div class="concurso-mobile-card__top">
          <h3 class="concurso-mobile-card__title">${c.name}</h3>
          <span class="badge ${badgeClass}">${c.statusLabel}</span>
        </div>
        <p class="concurso-mobile-card__role">${c.role}</p>
        <div class="concurso-mobile-card__meta">
          <span>Vagas (DF): ${c.vagas}</span>
          ${renderAdherenceMeter(activeCols.length, MATRIX_COLUMNS.length)}
        </div>
        <div class="concurso-mobile-progress">
          <div class="concurso-mobile-progress__top">
            <span>Seu avanço nas matérias do plano:</span>
            <span class="concurso-mobile-progress__pct ${examProg.isDone ? 'concurso-mobile-progress__pct--done' : ''}">${examProg.percent}%</span>
          </div>
          <div class="progress-bar progress-bar--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${examProg.percent}">
            <div class="progress-bar__fill ${examProg.isDone ? 'progress-bar__fill--done' : ''}" style="width: ${examProg.percent}%"></div>
          </div>
        </div>
        <div class="concurso-mobile-card__subjects">
          ${activeCols
            .map(
              (col) =>
                `<span class="concurso-mobile-card__tag" data-subject-color="${col.subjectId}">${col.abbr}</span>`
            )
            .join('')}
        </div>
      </article>
    `;
  }).join('');
}

function renderConcursosReferences() {
  const listEl = document.getElementById('concursosReferencesList');
  if (!listEl) return;

  listEl.innerHTML = CONCURSOS_LIST.map(
    (c) => `
      <li class="references-list__item">
        <span class="references-list__name">${c.name}</span> (${c.role}): ${c.ref}
      </li>
    `
  ).join('');
}

function renderIncidenceChart() {
  const canvas = document.getElementById('incidenceChart');
  if (!canvas || typeof Chart === 'undefined') return;

  if (appState.chartInstance) {
    appState.chartInstance.destroy();
    appState.chartInstance = null;
  }

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const isMobile = window.innerWidth <= 850;
  const textColor = isDark ? '#D2CFC7' : '#4A4D48';
  const gridColor = isDark ? 'rgba(245, 242, 235, 0.08)' : 'rgba(28, 29, 27, 0.08)';

  const sortedCols = [...MATRIX_COLUMNS]
    .map((col) => ({
      subjectId: col.subjectId,
      label: col.abbr.replace('.', ''),
      fullName: col.subject,
      count: CONCURSOS_LIST.reduce((acc, c) => acc + (col.map[c.id] ? 1 : 0), 0)
    }))
    .sort((a, b) => b.count - a.count);

  const barColors = sortedCols.map((r) => {
    const palette = SUBJECT_COLORS[r.subjectId];
    return palette ? (isDark ? palette.dark : palette.light) : '#1D5FD6';
  });

  appState.chartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: sortedCols.map((r) => r.label),
      datasets: [
        {
          label: 'Provas que cobram (de 10)',
          data: sortedCols.map((r) => r.count),
          backgroundColor: barColors,
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: isMobile ? 'y' : 'x',
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            title: (items) => sortedCols[items[0].dataIndex].fullName,
            label: (ctx) => {
              const val = isMobile ? ctx.parsed.x : ctx.parsed.y;
              return ` Cai em ${val} de 10 concursos`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: isMobile ? 10 : undefined,
          ticks: {
            color: textColor,
            stepSize: 2,
            font: { family: "'Nunito', sans-serif", size: 13, weight: '600' }
          },
          grid: { color: isMobile ? gridColor : 'transparent' }
        },
        y: {
          beginAtZero: true,
          max: isMobile ? undefined : 10,
          ticks: {
            color: textColor,
            stepSize: 2,
            font: { family: "'Nunito', sans-serif", size: 13, weight: '600' }
          },
          grid: { color: isMobile ? 'transparent' : gridColor }
        }
      }
    }
  });
}

/* === [CAPÍTULO] INICIALIZAÇÃO E EVENTOS DO DOM === */

document.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  initMotivationalQuote();
  initHubAvatar();
  updateAllProgressIndicators();
  updateHubSpotlight();

  // Fallback gracioso caso avatar.jpeg não exista no diretório raiz
  const hubAvatarImg = document.getElementById('hubAvatarImg');
  const hubAvatarWrap = document.getElementById('hubAvatarWrap');
  if (hubAvatarImg && hubAvatarWrap) {
    hubAvatarImg.addEventListener('error', () => {
      hubAvatarWrap.innerHTML = '<i class="fa-solid fa-user hub__avatar-fallback" aria-hidden="true"></i>';
    });
  }

  // Botão "Estudar Agora" no Hub vai direto para a Trilha
  const btnHubStartNext = document.getElementById('btnHubStartNext');
  if (btnHubStartNext) {
    btnHubStartNext.addEventListener('click', () => {
      navigateTo('trilha');
    });
  }

  // Cartões do Hub, Abas Desktop, Barra Mobile, Ajustes e Voltar ao Início
  document.querySelectorAll('.hub-card').forEach((card) => {
    const go = () => navigateTo(card.dataset.target);
    card.addEventListener('click', go);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.route));
  });

  const btnBackHub = document.getElementById('btnBackHub');
  if (btnBackHub) {
    btnBackHub.addEventListener('click', () => navigateTo('hub'));
  }

  // Seletor de Tema (Claro / Escuro) na página Ajustes
  const themeSelector = document.getElementById('themeSelector');
  if (themeSelector) {
    themeSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-value]');
      if (!btn) return;
      applyTheme(btn.dataset.themeValue);
    });
  }

  // Botão "Ver fila completa" / "Mostrar só 5" na Trilha
  const btnToggleFullQueue = document.getElementById('btnToggleFullQueue');
  if (btnToggleFullQueue) {
    btnToggleFullQueue.addEventListener('click', () => {
      appState.showFullQueue = !appState.showFullQueue;
      renderTrilhaView();
    });
  }

  // Botão Mostrar / Ocultar da seção Concluídos na Trilha
  const btnToggleCompletedSection = document.getElementById('btnToggleCompletedSection');
  if (btnToggleCompletedSection) {
    btnToggleCompletedSection.addEventListener('click', () => {
      appState.showCompletedSection = !appState.showCompletedSection;
      renderTrilhaView();
    });
  }

  // Botão de Ajuda Compacto em Concursos
  const btnConcursosHelp = document.getElementById('btnConcursosHelp');
  if (btnConcursosHelp) {
    btnConcursosHelp.addEventListener('click', () => {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Como selecionamos os concursos?',
          html: `
            <p style="text-align:left; font-size: 1rem; line-height: 1.65;">
              • Provas de nível médio em Brasília/DF.<br>
              • Não exigem CNH nem curso técnico.<br>
              • As marcações seguem exatamente os editais oficiais listados no rodapé da página.<br>
              • A coluna "Seu avanço" calcula quantos tópicos das 8 matérias do site você já concluiu para cada edital.
            </p>
          `,
          imageUrl: AVATAR_IMAGES.glasses,
          imageWidth: 136,
          imageHeight: 136,
          imageAlt: 'Camila explicando os critérios',
          customClass: { image: 'swal-camila-img' },
          confirmButtonText: 'Entendi',
          confirmButtonColor: '#1D5FD6'
        });
      }
    });
  }

  // Filtro de Disciplina na View Matérias
  const subjectPills = document.getElementById('subjectFilterPills');
  if (subjectPills) {
    subjectPills.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-subject]');
      if (!pill) return;
      appState.subjectFilter = pill.dataset.subject;
      if (appState.subjectFilter === 'todas') {
        appState.expandedSubjects.clear();
      }
      renderTopicosView();
    });
  }

  // Seletor de Foco da Trilha (em Ajustes)
  const trailFocusSelector = document.getElementById('trailFocusSelector');
  if (trailFocusSelector) {
    trailFocusSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-focus]');
      if (!btn || !TRAIL_FOCUS_PROFILES[btn.dataset.focus]) return;
      appState.trailFocus = btn.dataset.focus;
      savePreferencesToStorage();
      updateAllProgressIndicators();
      updateHubSpotlight();
      renderAjustesView();
    });
  }

  // Seletor de Quantidade Simultânea (em Ajustes)
  const simultaneousSelector = document.getElementById('simultaneousSelector');
  if (simultaneousSelector) {
    simultaneousSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-count]');
      if (!btn) return;
      appState.simultaneousCount = parseInt(btn.dataset.count, 10);
      savePreferencesToStorage();
      updateHubSpotlight();
      renderAjustesView();
    });
  }

  // Botão Zerar Progresso com Confirmação (em Ajustes)
  const btnResetProgress = document.getElementById('btnResetProgress');
  if (btnResetProgress) {
    btnResetProgress.addEventListener('click', () => {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Zerar todo o progresso?',
          text: 'Todos os tópicos marcados voltarão para pendente.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#B8293D',
          cancelButtonColor: '#6E726B',
          confirmButtonText: 'Sim, zerar tudo',
          cancelButtonText: 'Cancelar'
        }).then((result) => {
          if (result.isConfirmed) {
            appState.completedSubtopics.clear();
            appState.celebratedMilestones.clear();
            appState.celebratedExams.clear();
            appState.expandedTopics.clear();
            appState.showCompletedSection = false;
            saveCompletedToStorage();
            saveCelebrationsToStorage();
            initMotivationalQuote();
            initHubAvatar();
            updateAllProgressIndicators();
            updateHubSpotlight();
            Swal.fire({
              title: 'Tudo zerado!',
              text: 'A trilha recomeçou do Passo #01.',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });
          }
        });
      }
    });
  }

  // Delegação Global no Conteúdo Principal (Subtópicos, Tópicos e Acordeões)
  const mainArea = document.getElementById('mainArea');
  if (mainArea) {
    mainArea.addEventListener('click', (e) => {
      const subtopicBtn = e.target.closest('[data-toggle-subtopic]');
      if (subtopicBtn) {
        toggleSubtopicCompletion(subtopicBtn.dataset.toggleSubtopic);
        return;
      }

      const topicAllBtn = e.target.closest('[data-toggle-topic-all]');
      if (topicAllBtn) {
        toggleWholeTopicCompletion(topicAllBtn.dataset.toggleTopicAll);
        return;
      }

      const expandTopicTrigger = e.target.closest('[data-toggle-topic]');
      if (expandTopicTrigger) {
        const topicId = expandTopicTrigger.dataset.toggleTopic;
        if (appState.expandedTopics.has(topicId)) {
          appState.expandedTopics.delete(topicId);
        } else {
          appState.expandedTopics.add(topicId);
        }
        refreshActiveRoute();
        return;
      }

      const accordionBtn = e.target.closest('[data-toggle-accordion]');
      if (accordionBtn) {
        const subId = accordionBtn.dataset.toggleAccordion;
        if (appState.subjectFilter !== 'todas') return;
        if (appState.expandedSubjects.has(subId)) {
          appState.expandedSubjects.delete(subId);
        } else {
          appState.expandedSubjects.add(subId);
        }
        renderSubjectBlocks();
      }
    });

    mainArea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const expandTopicTrigger = e.target.closest('[data-toggle-topic]');
        if (expandTopicTrigger) {
          e.preventDefault();
          const topicId = expandTopicTrigger.dataset.toggleTopic;
          if (appState.expandedTopics.has(topicId)) {
            appState.expandedTopics.delete(topicId);
          } else {
            appState.expandedTopics.add(topicId);
          }
          refreshActiveRoute();
        }
      }
    });
  }

  // Reajuste do Gráfico Chart.js ao Redimensionar
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (appState.currentRoute === 'concursos') {
        renderIncidenceChart();
      }
    }, 220);
  });

  animateViewEntrance(document.getElementById('viewHub'));
});