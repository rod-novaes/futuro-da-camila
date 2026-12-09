/* === [CAPÍTULO] DADOS ESTRUTURAIS E BASE DE CONHECIMENTO === */

/* --- [Seção] Chaves de Persistência (localStorage) --- */
const STORAGE_KEYS = {
  COMPLETED: 'futuro_camila_completed_v1',
  SIMULTANEOUS: 'futuro_camila_simultaneous_v1',
  HIDE_COMPLETED: 'futuro_camila_hide_completed_v1',
  THEME: 'futuro_camila_theme_v1'
};

/* --- [Seção] Paleta Visual das 7 Matérias --- */
const SUBJECT_COLORS = {
  'portugues': { light: '#E11D48', dark: '#FB7185' },
  'mat-basica': { light: '#2563EB', dark: '#60A5FA' },
  'mat-financeira': { light: '#059669', dark: '#34D399' },
  'estatistica': { light: '#7C3AED', dark: '#A78BFA' },
  'rlm': { light: '#D97706', dark: '#FBBF24' },
  'informatica': { light: '#0891B2', dark: '#22D3EE' },
  'administracao': { light: '#C026D3', dark: '#E879F9' }
};

/* --- [Seção] Metadados dos 10 Concursos Mapeados --- */
const CONCURSOS_LIST = [
  {
    id: 'ebserh',
    name: 'EBSERH',
    role: 'Assistente Administrativo',
    status: 'autorizado',
    statusLabel: 'Autorizado (FGV)',
    category: 'administrativo',
    vagas: '5 a 20 (DF)'
  },
  {
    id: 'caixa',
    name: 'Caixa',
    role: 'Técnico Bancário',
    status: 'previsto',
    statusLabel: 'Previsto',
    category: 'bancario',
    vagas: '15 a 35 (DF)'
  },
  {
    id: 'bb',
    name: 'Banco do Brasil',
    role: 'Escriturário',
    status: 'previsto',
    statusLabel: 'Previsto',
    category: 'bancario',
    vagas: '30 a 70 (DF)'
  },
  {
    id: 'inss',
    name: 'INSS',
    role: 'Técnico do Seguro Social',
    status: 'previsto',
    statusLabel: 'Solicitado',
    category: 'administrativo',
    vagas: '15 a 40 (DF)'
  },
  {
    id: 'ibge',
    name: 'IBGE',
    role: 'Técnico em Inf. Geográficas',
    status: 'previsto',
    statusLabel: 'Solicitado',
    category: 'administrativo',
    vagas: '5 a 15 (DF)'
  },
  {
    id: 'prf',
    name: 'PRF Adm.',
    role: 'Agente Administrativo',
    status: 'previsto',
    statusLabel: 'Solicitado',
    category: 'administrativo',
    vagas: '15 a 30 (DF)'
  },
  {
    id: 'metro',
    name: 'Metrô-DF',
    role: 'Assistente Administrativo',
    status: 'autorizado',
    statusLabel: 'Autorizado',
    category: 'administrativo',
    vagas: '20 a 40 (DF)'
  },
  {
    id: 'bacen',
    name: 'BACEN',
    role: 'Técnico (Área 1)',
    status: 'autorizado',
    statusLabel: 'Autorizado (FGV)',
    category: 'bancario',
    vagas: '30 a 40 (DF)'
  },
  {
    id: 'ibram',
    name: 'IBRAM-DF',
    role: 'Técnico Ambiental',
    status: 'autorizado',
    statusLabel: 'Autorizado',
    category: 'administrativo',
    vagas: '9 vagas (DF)'
  },
  {
    id: 'cnu',
    name: 'CNU (Bloco 8)',
    role: 'Nível Intermediário',
    status: 'previsto',
    statusLabel: 'Em Estudo',
    category: 'administrativo',
    vagas: '120 a 300'
  }
];

/* --- [Seção] Matriz Cruzada Limitada às 7 Matérias --- */
const MATRIX_ROWS = [
  {
    subjectId: 'portugues',
    subject: 'Língua Portuguesa',
    shortLabel: 'Português',
    map: {
      ebserh: true, caixa: true, bb: true, inss: true, ibge: true,
      prf: true, metro: true, bacen: true, ibram: true, cnu: true
    }
  },
  {
    subjectId: 'mat-basica',
    subject: 'Matemática Básica',
    shortLabel: 'Mat. Básica',
    map: {
      ebserh: true, caixa: true, bb: true, inss: false, ibge: true,
      prf: false, metro: true, bacen: true, ibram: false, cnu: true
    }
  },
  {
    subjectId: 'rlm',
    subject: 'Raciocínio Lógico',
    shortLabel: 'Raciocínio Lógico',
    map: {
      ebserh: true, caixa: false, bb: false, inss: true, ibge: true,
      prf: true, metro: true, bacen: true, ibram: true, cnu: false
    }
  },
  {
    subjectId: 'informatica',
    subject: 'Informática',
    shortLabel: 'Informática',
    map: {
      ebserh: true, caixa: true, bb: true, inss: true, ibge: false,
      prf: true, metro: true, bacen: false, ibram: true, cnu: false
    }
  },
  {
    subjectId: 'administracao',
    subject: 'Administração e Gestão Pública',
    shortLabel: 'Administração',
    map: {
      ebserh: true, caixa: false, bb: false, inss: false, ibge: false,
      prf: true, metro: true, bacen: true, ibram: true, cnu: false
    }
  },
  {
    subjectId: 'estatistica',
    subject: 'Estatística e Probabilidade',
    shortLabel: 'Estatística',
    map: {
      ebserh: false, caixa: true, bb: true, inss: false, ibge: true,
      prf: false, metro: false, bacen: false, ibram: false, cnu: true
    }
  },
  {
    subjectId: 'mat-financeira',
    subject: 'Matemática Financeira',
    shortLabel: 'Mat. Financeira',
    map: {
      ebserh: false, caixa: true, bb: true, inss: false, ibge: false,
      prf: false, metro: false, bacen: false, ibram: false, cnu: false
    }
  }
];

/* --- [Seção] Conteúdo Programático das 7 Matérias (Simples -> Complexo) --- */
const SUBJECTS_DATA = [
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    icon: 'fa-solid fa-feather-pointed',
    priority: 1,
    incidenceLabel: 'Cai em 10 de 10 provas',
    topics: [
      {
        id: 'pt-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Ortografia Oficial e Acentuação Gráfica',
        summary: 'Regras do Novo Acordo Ortográfico, acentuação de oxítonas, paroxítonas, proparoxítonas, hiatos e emprego do hífen.',
        subtopics: [
          'Emprego das letras e dígrafos; uso dos porquês',
          'Regras gerais e especiais de acentuação gráfica (monossílabos, oxítonas, paroxítonas e proparoxítonas)',
          'Acentuação dos hiatos e acentos diferenciais vigentes',
          'Emprego básico e obrigatório do hífen'
        ]
      },
      {
        id: 'pt-02',
        order: 2,
        level: 'base',
        levelLabel: 'Início',
        title: 'Morfologia: Classes de Palavras',
        summary: 'Reconhecimento e valor semântico de substantivos, adjetivos, artigos, numerais, advérbios, preposições e conjunções.',
        subtopics: [
          'Identificação e flexão de substantivos, adjetivos, artigos e numerais',
          'Advérbios e locuções adverbiais (tempo, modo, lugar, intensidade)',
          'Preposições essenciais e acidentais e seus valores',
          'Conjunções coordenativas e subordinativas (introdução)'
        ]
      },
      {
        id: 'pt-03',
        order: 3,
        level: 'base',
        levelLabel: 'Início',
        title: 'Verbos e Pronomes: Tempos, Modos e Vozes',
        summary: 'Conjugação verbal, correlação entre tempos e modos, vozes verbais e emprego de pronomes pessoais, relativos e demonstrativos.',
        subtopics: [
          'Tempos e modos verbais (indicativo, subjuntivo e imperativo)',
          'Vozes verbais (ativa, passiva analítica, passiva sintética e reflexiva)',
          'Pronomes pessoais retos, oblíquos e de tratamento',
          'Pronomes demonstrativos (este, esse, aquele) e relativos (que, quem, cujo, onde)'
        ]
      },
      {
        id: 'pt-04',
        order: 4,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Sintaxe da Oração: Termos Essenciais e Integrantes',
        summary: 'Análise sintática do período simples: tipos de sujeito, transitividade verbal, complementos e adjuntos.',
        subtopics: [
          'Sujeito (simples, composto, oculto, indeterminado e oração sem sujeito) e predicado',
          'Predicação verbal e transitividade (VTD, VTI, VTDI, VI e VL)',
          'Objeto direto, objeto indireto, complemento nominal e agente da passiva',
          'Adjunto adnominal, adjunto adverbial, aposto e vocativo'
        ]
      },
      {
        id: 'pt-05',
        order: 5,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Período Composto (Coordenação e Subordinação)',
        summary: 'Relações lógicas entre orações coordenadas e subordinadas substantivas, adjetivas e adverbiais.',
        subtopics: [
          'Orações coordenadas (aditivas, adversativas, alternativas, conclusivas e explicativas)',
          'Orações subordinadas substantivas',
          'Orações subordinadas adjetivas (restritivas e explicativas — sentido e vírgula)',
          'Orações subordinadas adverbiais (causa, concessão, condição, consequência, tempo e fim)'
        ]
      },
      {
        id: 'pt-06',
        order: 6,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Pontuação e Colocação Pronominal',
        summary: 'Uso da vírgula no período simples e composto, ponto e vírgula, dois-pontos e regras de próclise, mesóclise e ênclise.',
        subtopics: [
          'Emprego obrigatório e proibido da vírgula',
          'Emprego de ponto e vírgula, dois-pontos, travessão e aspas',
          'Fatores de atração para próclise',
          'Regras de ênclise e mesóclise na norma culta'
        ]
      },
      {
        id: 'pt-07',
        order: 7,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Concordância Verbal e Nominal',
        summary: 'Casos gerais e especiais de concordância com sujeito composto, partitivos, verbos impessoais e partículas "se".',
        subtopics: [
          'Concordância verbal: regra geral, sujeito posposto e composto',
          'Concordância com partitivos, porcentagens e "que" / "quem"',
          'Verbos impessoais (haver, fazer) e partícula apassivadora "se"',
          'Concordância nominal (anexo, incluso, meio, bastante, alerta, menos)'
        ]
      },
      {
        id: 'pt-08',
        order: 8,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Regência Verbal/Nominal e Crase',
        summary: 'Preposições exigidas por verbos e nomes e domínio completo dos casos obrigatórios, facultativos e proibidos de crase.',
        subtopics: [
          'Regência dos principais verbos de prova (assistir, aspirar, visar, implicar, obedecer, preferir)',
          'Regência nominal e preposição antes de pronomes relativos',
          'Regra geral da crase e casos proibidos',
          'Crase facultativa e casos especiais (locuções femininas, horas, nomes de lugar)'
        ]
      },
      {
        id: 'pt-09',
        order: 9,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Interpretação Textual, Coesão e Reescrita',
        summary: 'Compreensão de textos, inferência, conectores, significação de palavras e reescritura mantendo sentido e correção.',
        subtopics: [
          'Compreensão literal vs. interpretação (inferência e pressupostos)',
          'Tipologias textuais (narrativo, descritivo, dissertativo, injuntivo)',
          'Coesão referencial e sequencial; sinônimos, parônimos e denotação/conotação',
          'Reescritura de frases mantendo o sentido original e a correção gramatical'
        ]
      }
    ]
  },
  {
    id: 'mat-basica',
    name: 'Matemática Básica',
    shortName: 'Mat. Básica',
    icon: 'fa-solid fa-calculator',
    priority: 2,
    incidenceLabel: 'Cai em 7 de 10 provas',
    topics: [
      {
        id: 'mb-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Conjuntos Numéricos, Frações, MDC e MMC',
        summary: 'Operações fundamentais com números naturais, inteiros, racionais e reais, divisibilidade, múltiplos e divisores.',
        subtopics: [
          'Operações com inteiros, frações e decimais; expressões numéricas',
          'Critérios de divisibilidade e decomposição em fatores primos',
          'Problemas envolvendo MMC e MDC',
          'Potenciação e radiciação básica'
        ]
      },
      {
        id: 'mb-02',
        order: 2,
        level: 'base',
        levelLabel: 'Início',
        title: 'Sistemas de Medidas e Conversão',
        summary: 'Transformação de unidades de comprimento, área, volume, capacidade, massa e tempo em problemas práticos.',
        subtopics: [
          'Unidades de comprimento (km, m, cm) e massa (kg, g, mg)',
          'Unidades de área (m², cm², hectares) e volume (m³, dm³, cm³)',
          'Relação entre volume e capacidade (1 dm³ = 1 L; 1 m³ = 1.000 L)',
          'Unidades de tempo (horas, minutos, segundos) e escalas'
        ]
      },
      {
        id: 'mb-03',
        order: 3,
        level: 'base',
        levelLabel: 'Início',
        title: 'Razão, Proporção e Regra de Três',
        summary: 'Grandezas diretamente e inversamente proporcionais, partilha proporcional e regra de três simples e composta.',
        subtopics: [
          'Conceito de razão e propriedades das proporções',
          'Divisão diretamente e inversamente proporcional',
          'Regra de três simples (direta e inversa)',
          'Regra de três composta'
        ]
      },
      {
        id: 'mb-04',
        order: 4,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Porcentagem e Variação Percentual',
        summary: 'Cálculos percentuais, fatores de aumento e desconto, acréscimos/descontos sucessivos e lucro.',
        subtopics: [
          'Representação percentual, fracionária e decimal',
          'Fatores multiplicativos de aumento e redução',
          'Aumentos e descontos sucessivos',
          'Problemas comerciais de custo, venda e margem de lucro'
        ]
      },
      {
        id: 'mb-05',
        order: 5,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Equações de 1º e 2º Graus e Sistemas',
        summary: 'Modelagem algébrica de problemas com uma ou duas incógnitas, equações quadráticas e inequações.',
        subtopics: [
          'Equações do 1º grau e interpretação algébrica de enunciados',
          'Sistemas de equações do 1º grau (adição e substituição)',
          'Equações do 2º grau (Bhaskara, soma e produto)',
          'Noções básicas de inequações do 1º grau'
        ]
      },
      {
        id: 'mb-06',
        order: 6,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Funções Afim (1º Grau) e Quadrática (2º Grau)',
        summary: 'Domínio, imagem, raízes, gráficos no plano cartesiano e cálculo de máximo e mínimo da parábola.',
        subtopics: [
          'Função afim f(x) = ax + b: coeficientes, raiz e crescimento',
          'Leitura e interpretação de gráficos lineares',
          'Função quadrática f(x) = ax² + bx + c: concavidade e raízes',
          'Coordenadas do vértice (Xv e Yv) para máximo e mínimo'
        ]
      },
      {
        id: 'mb-07',
        order: 7,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Sequências (PA e PG) e Geometria Básica',
        summary: 'Progressões aritméticas e geométricas, Teorema de Pitágoras, áreas planas e volume de sólidos.',
        subtopics: [
          'Progressão Aritmética (PA): razão, termo geral e soma',
          'Progressão Geométrica (PG): razão, termo geral e soma finita',
          'Geometria Plana: perímetro e área das figuras principais; Pitágoras',
          'Geometria Espacial: volume de cubo, paralelepípedo e cilindro'
        ]
      }
    ]
  },
  {
    id: 'rlm',
    name: 'Raciocínio Lógico',
    shortName: 'Raciocínio Lógico',
    icon: 'fa-solid fa-puzzle-piece',
    priority: 3,
    incidenceLabel: 'Cai em 7 de 10 provas',
    topics: [
      {
        id: 'rlm-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Proposições Lógicas e Conectivos',
        summary: 'Identificação de proposições simples e compostas, sentenças abertas e operadores lógicos básicos.',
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
        level: 'base',
        levelLabel: 'Início',
        title: 'Tabelas-Verdade e Classificação Lógica',
        summary: 'Construção e valor lógico de proposições compostas, tautologia, contradição e contingência.',
        subtopics: [
          'Regras práticas de valoração de cada conectivo',
          'Número de linhas da tabela-verdade (2^n) e ordem de precedência',
          'Identificação de tautologias, contradições e contingências'
        ]
      },
      {
        id: 'rlm-03',
        order: 3,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Negações Lógicas e Leis de De Morgan',
        summary: 'Técnicas de negação de conjunções, disjunções, condicionais, bicondicionais e quantificadores.',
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
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Equivalências Lógicas',
        summary: 'Reescrita equivalente de proposições compostas, com foco na contrapositiva e na equivalência disjuntiva.',
        subtopics: [
          'Equivalência 1 da condicional (contrapositiva: ~q → ~p)',
          'Equivalência 2 da condicional (disjuntiva: ~p ∨ q)',
          'Equivalências com bicondicional e propriedades distributivas'
        ]
      },
      {
        id: 'rlm-05',
        order: 5,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Teoria dos Conjuntos e Diagramas de Venn',
        summary: 'Operações entre conjuntos e resolução de problemas com dois ou três conjuntos interseccionados.',
        subtopics: [
          'Pertinência, inclusão, subconjuntos e conjunto das partes',
          'União, intersecção, diferença e complementar',
          'Problemas práticos com diagramas de Venn (2 e 3 conjuntos)'
        ]
      },
      {
        id: 'rlm-06',
        order: 6,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Argumentação, Diagramas e Verdades/Mentiras',
        summary: 'Validade de argumentos, silogismos categóricos, problemas de verdades e mentiras e sequências lógicas.',
        subtopics: [
          'Diagramas lógicos (Todo, Algum, Nenhum) e conclusões válidas',
          'Análise de validade de argumentos compostos',
          'Problemas de associação lógica e verdades/mentiras',
          'Sequências lógicas de números, letras, figuras e calendários'
        ]
      }
    ]
  },
  {
    id: 'informatica',
    name: 'Informática',
    shortName: 'Informática',
    icon: 'fa-solid fa-laptop-code',
    priority: 4,
    incidenceLabel: 'Cai em 7 de 10 provas',
    topics: [
      {
        id: 'inf-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Hardware, Software, Windows e Linux',
        summary: 'Componentes básicos de computadores, tipos de memória, gerenciamento de arquivos no Windows 10/11 e noções de Linux.',
        subtopics: [
          'Hardware (CPU, RAM/ROM/Cache, periféricos e armazenamento)',
          'Windows 10 e 11: Explorador de Arquivos, pastas, extensões e atalhos',
          'Configurações, ferramentas do sistema e lixeira',
          'Noções de Linux: diretórios e comandos básicos (ls, cd, mkdir, cp, mv, rm)'
        ]
      },
      {
        id: 'inf-02',
        order: 2,
        level: 'base',
        levelLabel: 'Início',
        title: 'Editores de Texto e Apresentações',
        summary: 'Formatação de documentos, estilos, tabelas, mala direta, revisão de texto e criação de slides.',
        subtopics: [
          'Word e LibreOffice Writer: fonte, parágrafo, estilos e quebras',
          'Cabeçalhos, rodapés, numeração, sumário automático e tabelas',
          'Controle de alterações, comentários e mala direta',
          'PowerPoint e Impress: slide mestre, transições e animações'
        ]
      },
      {
        id: 'inf-03',
        order: 3,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Planilhas Eletrônicas (Excel e Calc)',
        summary: 'Estrutura de planilhas, referências relativas e absolutas, fórmulas, funções essenciais, filtros e gráficos.',
        subtopics: [
          'Células e referências relativa, absoluta ($A$1) e mista',
          'Funções básicas: SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONT.NÚM, CONT.VALORES',
          'Funções condicionais: SE, E, OU, SOMASE, CONT.SE',
          'Funções de busca (PROCV, PROCX, ÍNDICE/CORRESP), classificação e filtros'
        ]
      },
      {
        id: 'inf-04',
        order: 4,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Internet, Navegadores, E-mail e Nuvem',
        summary: 'Funcionamento da web, protocolos de rede, navegadores, correio eletrônico, videoconferência e nuvem.',
        subtopics: [
          'Internet, Intranet, Extranet, URL, IP e DNS',
          'Protocolos: HTTP, HTTPS, FTP, SMTP, POP3 e IMAP',
          'Navegadores: aba anônima, cookies, cache, histórico e buscas avançadas',
          'E-mail (Para, CC, CCO), nuvem (Drive, OneDrive) e reuniões (Teams, Meet)'
        ]
      },
      {
        id: 'inf-05',
        order: 5,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Segurança da Informação e Ameaças',
        summary: 'Princípios de segurança, tipos de malware, golpes virtuais, criptografia, certificação digital e backups.',
        subtopics: [
          'Princípios: Confidencialidade, Integridade, Disponibilidade e Autenticidade',
          'Malwares: vírus, worm, trojan, ransomware, spyware, adware, rootkit',
          'Golpes e ataques: phishing, engenharia social, pharming, spoofing e DDoS',
          'Defesas: antivírus, firewall, VPN, MFA, criptografia, assinatura digital e backup'
        ]
      }
    ]
  },
  {
    id: 'administracao',
    name: 'Administração e Gestão Pública',
    shortName: 'Administração',
    icon: 'fa-solid fa-sitemap',
    priority: 5,
    incidenceLabel: 'Cai em 5 de 10 provas',
    topics: [
      {
        id: 'adm-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Processo Administrativo (PODC) e Eficiência',
        summary: 'As quatro funções da administração (Planejar, Organizar, Dirigir e Controlar) e eficiência, eficácia e efetividade.',
        subtopics: [
          'Funções administrativas: Planejamento, Organização, Direção e Controle',
          'Níveis de planejamento (estratégico, tático, operacional) e Matriz SWOT',
          'Estruturas organizacionais, departamentalização e descentralização',
          'Indicadores: eficiência, eficácia e efetividade'
        ]
      },
      {
        id: 'adm-02',
        order: 2,
        level: 'base',
        levelLabel: 'Início',
        title: 'Gestão de Pessoas nas Organizações',
        summary: 'Teorias motivacionais, estilos de liderança, comunicação interna, trabalho em equipe e avaliação de desempenho.',
        subtopics: [
          'Motivação: Hierarquia de Maslow e Dois Fatores de Herzberg',
          'Liderança: autocrática, democrática, liberal e situacional',
          'Comunicação organizacional (fluxos e barreiras) e trabalho em equipe',
          'Gestão por competências e avaliação de desempenho'
        ]
      },
      {
        id: 'adm-03',
        order: 3,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Gestão de Processos e Qualidade',
        summary: 'Mapeamento de processos, ciclo PDCA e aplicação das principais ferramentas de melhoria contínua.',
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
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Administração de Recursos Materiais',
        summary: 'Classificação de materiais, gestão de estoques, armazenagem e noções básicas de compras públicas.',
        subtopics: [
          'Classificação de materiais: Curva ABC e Criticidade XYZ',
          'Gestão de estoques: mínimo, máximo, ponto de pedido e inventário',
          'Recebimento, armazenagem e distribuição de materiais',
          'Noções gerais de compras e licitações (Lei nº 14.133/2021)'
        ]
      },
      {
        id: 'adm-05',
        order: 5,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Administração Pública, Estado e Governança',
        summary: 'Modelos de gestão pública, princípios constitucionais (LIMPE), administração direta/indireta e governança.',
        subtopics: [
          'Modelos: patrimonialista, burocrática e gerencial',
          'Princípios constitucionais: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE)',
          'Administração Direta e Indireta (Autarquias, Fundações, EP e SEM)',
          'Governança pública, transparência e accountability'
        ]
      }
    ]
  },
  {
    id: 'estatistica',
    name: 'Estatística e Probabilidade',
    shortName: 'Estatística',
    icon: 'fa-solid fa-chart-pie',
    priority: 6,
    incidenceLabel: 'Cai em 4 de 10 provas',
    topics: [
      {
        id: 'est-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Análise Combinatória: Contagem e Agrupamentos',
        summary: 'Técnicas de contagem que servem de base para o cálculo de espaços amostrais em probabilidade.',
        subtopics: [
          'Princípio Fundamental da Contagem e fatorial',
          'Permutação simples, com repetição e circular',
          'Arranjo simples (a ordem importa)',
          'Combinação simples (a ordem não importa)'
        ]
      },
      {
        id: 'est-02',
        order: 2,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Estatística Descritiva: Dados e Gráficos',
        summary: 'Conceitos de população e amostra, classificação de variáveis e leitura de tabelas de frequência e gráficos.',
        subtopics: [
          'População, amostra e variáveis (qualitativas e quantitativas)',
          'Frequência absoluta, relativa e acumulada',
          'Leitura de gráficos: colunas, barras, setores, linhas e histogramas'
        ]
      },
      {
        id: 'est-03',
        order: 3,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Tendência Central e Dispersão',
        summary: 'Cálculo e interpretação de média, mediana, moda, amplitude, variância, desvio-padrão e coeficiente de variação.',
        subtopics: [
          'Média aritmética simples e ponderada',
          'Mediana e Moda',
          'Dispersão: amplitude, variância e desvio-padrão',
          'Coeficiente de variação'
        ]
      },
      {
        id: 'est-04',
        order: 4,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Probabilidade, Condicional e Binomial',
        summary: 'Cálculo de probabilidades em eventos simples e compostos, independência, Teorema de Bayes e binomial.',
        subtopics: [
          'Espaço amostral, evento e probabilidade clássica',
          'União de eventos e evento complementar',
          'Probabilidade condicional, eventos independentes e Teorema de Bayes',
          'Noções de distribuição binomial'
        ]
      }
    ]
  },
  {
    id: 'mat-financeira',
    name: 'Matemática Financeira',
    shortName: 'Mat. Financeira',
    icon: 'fa-solid fa-coins',
    priority: 7,
    incidenceLabel: 'Cai em 2 de 10 provas (Bancos)',
    topics: [
      {
        id: 'mf-01',
        order: 1,
        level: 'base',
        levelLabel: 'Início',
        title: 'Conceitos Iniciais e Juros Simples',
        summary: 'Valor do dinheiro no tempo, capital, taxa, prazo, montante e taxas proporcionais em capitalização simples.',
        subtopics: [
          'Capital, juros, taxa, prazo e montante',
          'Fórmulas de juros simples (J = C · i · t) e montante',
          'Taxas proporcionais e ajuste entre taxa e prazo'
        ]
      },
      {
        id: 'mf-02',
        order: 2,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Juros Compostos e Prazos Fracionários',
        summary: 'Capitalização exponencial, cálculo de montante, juros, taxa e prazo, além das convenções linear e exponencial.',
        subtopics: [
          'Fórmula do montante composto M = C · (1 + i)^t',
          'Cálculo de valor presente (descapitalização)',
          'Convenção linear e exponencial para prazos quebrados'
        ]
      },
      {
        id: 'mf-03',
        order: 3,
        level: 'intermediario',
        levelLabel: 'Médio',
        title: 'Taxas Equivalentes, Nominais e Taxa Real',
        summary: 'Conversão entre taxas compostas, relação entre taxa nominal e efetiva e cálculo da taxa real frente à inflação.',
        subtopics: [
          'Taxas equivalentes no regime composto',
          'Taxa nominal vs. taxa efetiva',
          'Taxa aparente, inflação e taxa real (Equação de Fisher)'
        ]
      },
      {
        id: 'mf-04',
        order: 4,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Descontos Simples e Compostos',
        summary: 'Operações de antecipação de títulos: desconto comercial (por fora) e desconto racional (por dentro).',
        subtopics: [
          'Valor nominal, valor atual e prazo de antecipação',
          'Desconto simples comercial (por fora) e racional (por dentro)',
          'Desconto composto racional e taxa efetiva'
        ]
      },
      {
        id: 'mf-05',
        order: 5,
        level: 'avancado',
        levelLabel: 'Avançado',
        title: 'Amortização (Price e SAC) e Fluxo de Caixa',
        summary: 'Planilhas de financiamento, cálculo de parcelas e saldo devedor na Tabela Price e SAC, séries uniformes, VPL e TIR.',
        subtopics: [
          'Tabela Price: prestações fixas, juros decrescentes',
          'Sistema SAC: amortização fixa e parcelas decrescentes; noções de SAM',
          'Séries uniformes de pagamentos (postecipadas e antecipadas)',
          'Conceitos de Fluxo de Caixa, VPL e TIR'
        ]
      }
    ]
  }
];

/* === [CAPÍTULO] ESTADO DA APLICAÇÃO === */

const appState = {
  currentRoute: 'hub',
  concursosFilter: 'todos',
  subjectFilter: 'todas',
  simultaneousCount: 3,
  hideCompleted: false,
  completedIds: new Set(),
  expandedSubjects: new Set(),
  activeModalTopicId: null,
  chartInstance: null
};

/* === [CAPÍTULO] UTILITÁRIOS DE PERSISTÊNCIA E COMPONENTES VISUAIS === */

/* --- [Seção] Carregar e Salvar Estado no localStorage --- */
function loadStateFromStorage() {
  try {
    const savedCompleted = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED) || '[]');
    if (Array.isArray(savedCompleted)) {
      appState.completedIds = new Set(savedCompleted);
    }

    const savedSim = parseInt(localStorage.getItem(STORAGE_KEYS.SIMULTANEOUS), 10);
    if (!Number.isNaN(savedSim) && savedSim >= 1 && savedSim <= 5) {
      appState.simultaneousCount = savedSim;
    }

    const savedHide = localStorage.getItem(STORAGE_KEYS.HIDE_COMPLETED);
    if (savedHide === 'true') {
      appState.hideCompleted = true;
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
    localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(Array.from(appState.completedIds)));
  } catch (error) {
    console.error('Erro ao salvar progresso:', error);
  }
}

function savePreferencesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.SIMULTANEOUS, String(appState.simultaneousCount));
    localStorage.setItem(STORAGE_KEYS.HIDE_COMPLETED, String(appState.hideCompleted));
  } catch (error) {
    console.error('Erro ao salvar preferências:', error);
  }
}

/* --- [Seção] Geradores de Indicadores Visuais (Nível e Aderência) --- */
function renderLevelPill(level, label) {
  const activeBars = level === 'base' ? 1 : level === 'intermediario' ? 2 : 3;
  const barsHtml = [1, 2, 3]
    .map((n) => `<span class="level-meter__bar ${n <= activeBars ? 'level-meter__bar--active' : ''}"></span>`)
    .join('');

  return `
    <span class="level-pill level-pill--${level}">
      <span class="level-meter" aria-hidden="true">${barsHtml}</span>
      <span>${label}</span>
    </span>
  `;
}

function renderAdherenceMeter(count, total) {
  const dotsHtml = Array.from({ length: total }, (_, idx) => {
    const filled = idx < count;
    return `<span class="adherence-dot ${filled ? 'adherence-dot--filled' : ''}"></span>`;
  }).join('');

  return `
    <div class="adherence-meter" title="${count} de ${total} matérias do seu plano">
      <span class="adherence-dots" aria-hidden="true">${dotsHtml}</span>
      <span class="adherence-label">${count}/${total}</span>
    </div>
  `;
}

/* --- [Seção] Gerenciamento de Tema Claro / Escuro --- */
function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');

  if (icon && label) {
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-sun';
      label.textContent = 'Claro';
    } else {
      icon.className = 'fa-solid fa-moon';
      label.textContent = 'Escuro';
    }
  }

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
  gsap.fromTo(
    element,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform' }
  );
}

/* --- [Seção] Roteador SPA --- */
function navigateTo(route) {
  appState.currentRoute = route;

  const views = {
    hub: document.getElementById('viewHub'),
    trilha: document.getElementById('viewTrilha'),
    topicos: document.getElementById('viewTopicos'),
    concursos: document.getElementById('viewConcursos')
  };

  Object.entries(views).forEach(([key, el]) => {
    if (el) {
      el.hidden = key !== route;
    }
  });

  const headerBrand = document.getElementById('headerBrand');
  const headerActiveNav = document.getElementById('headerActiveNav');
  const headerViewTitle = document.getElementById('headerViewTitle');
  const desktopTabs = document.getElementById('desktopTabs');
  const mobileBottomNav = document.getElementById('mobileBottomNav');

  const routeTitles = {
    trilha: 'Trilha',
    topicos: 'Matérias',
    concursos: 'Concursos'
  };

  if (route === 'hub') {
    headerBrand.hidden = false;
    headerActiveNav.hidden = true;
    desktopTabs.hidden = true;
    mobileBottomNav.hidden = true;
    updateHubSpotlight();
  } else {
    headerBrand.hidden = true;
    headerActiveNav.hidden = false;
    desktopTabs.hidden = false;
    mobileBottomNav.hidden = false;
    headerViewTitle.textContent = routeTitles[route] || 'Guia de Estudos';
  }

  document.querySelectorAll('.header__tab-btn').forEach((btn) => {
    btn.classList.toggle('header__tab-btn--active', btn.dataset.route === route);
  });

  document.querySelectorAll('.mobile-nav__item').forEach((btn) => {
    btn.classList.toggle('mobile-nav__item--active', btn.dataset.route === route);
  });

  if (route === 'concursos') {
    renderConcursosView();
  } else if (route === 'topicos') {
    renderTopicosView();
  } else if (route === 'trilha') {
    renderTrilhaView();
  }

  resetScrollPosition();
  animateViewEntrance(views[route]);
}

/* === [CAPÍTULO] PROGRESSO, TRILHA E FEEDBACK MOTIVACIONAL === */

/* --- [Seção] Estatísticas Globais e Individuais --- */
function getProgressStats() {
  let totalTopics = 0;
  let completedTopics = 0;

  const perSubject = SUBJECTS_DATA.map((subject) => {
    const total = subject.topics.length;
    const done = subject.topics.filter((t) => appState.completedIds.has(t.id)).length;
    totalTopics += total;
    completedTopics += done;

    return {
      id: subject.id,
      name: subject.name,
      shortName: subject.shortName,
      icon: subject.icon,
      total,
      done,
      percent: total > 0 ? Math.round((done / total) * 100) : 0
    };
  });

  const overallPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return {
    totalTopics,
    completedTopics,
    overallPercent,
    perSubject
  };
}

function updateAllProgressIndicators() {
  const stats = getProgressStats();

  const hubProgressText = document.getElementById('hubProgressText');
  const hubProgressFill = document.getElementById('hubProgressFill');
  const hubProgressBar = document.getElementById('hubProgressBar');

  if (hubProgressText) {
    hubProgressText.textContent = `${stats.overallPercent}% (${stats.completedTopics} de ${stats.totalTopics} tópicos)`;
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
  const remaining = stats.totalTopics - stats.completedTopics;

  if (hubTrilhaMeta) {
    hubTrilhaMeta.textContent = remaining === 0 ? 'Tudo concluído!' : `Faltam ${remaining} passos`;
  }
  if (hubTopicosMeta) {
    hubTopicosMeta.textContent = `7 matérias • ${stats.totalTopics} tópicos`;
  }

  const trilhaOverallCaption = document.getElementById('trilhaOverallCaption');
  const trilhaOverallPercent = document.getElementById('trilhaOverallPercent');
  const trilhaOverallFill = document.getElementById('trilhaOverallFill');
  const trilhaOverallBar = document.getElementById('trilhaOverallBar');

  if (trilhaOverallCaption) {
    trilhaOverallCaption.textContent = `${stats.completedTopics} de ${stats.totalTopics} tópicos feitos`;
  }
  if (trilhaOverallPercent) {
    trilhaOverallPercent.textContent = `${stats.overallPercent}%`;
  }
  if (trilhaOverallFill) {
    trilhaOverallFill.style.width = `${stats.overallPercent}%`;
    trilhaOverallFill.classList.toggle('progress-bar__fill--done', stats.overallPercent === 100);
  }
  if (trilhaOverallBar) {
    trilhaOverallBar.setAttribute('aria-valuenow', String(stats.overallPercent));
  }

  const grid = document.getElementById('subjectProgressGrid');
  if (grid) {
    grid.innerHTML = stats.perSubject
      .map(
        (sub) => `
        <div class="subject-mini-card" data-subject-color="${sub.id}">
          <div class="subject-mini-card__top">
            <span class="subject-mini-card__name" title="${sub.name}">
              <i class="${sub.icon}" aria-hidden="true"></i>
              <span>${sub.shortName}</span>
            </span>
            <span class="subject-mini-card__stat">${sub.done}/${sub.total}</span>
          </div>
          <div class="progress-bar progress-bar--sm" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${sub.percent}">
            <div class="progress-bar__fill ${sub.percent === 100 ? 'progress-bar__fill--done' : 'progress-bar__fill--subject'}" style="width: ${sub.percent}%"></div>
          </div>
        </div>
      `
      )
      .join('');
  }
}

/* --- [Seção] Cartão de Ação Direta no Hub (Próximo Passo) --- */
function updateHubSpotlight() {
  const trail = buildSequentialTrail(appState.simultaneousCount);
  const nextItem = trail.find((item) => !item.isCompleted) || null;

  const cardEl = document.getElementById('hubNextStepCard');
  const subjectEl = document.getElementById('hubNextSubject');
  const levelEl = document.getElementById('hubNextLevel');
  const titleEl = document.getElementById('hubNextTitle');
  const btnEl = document.getElementById('btnHubStartNext');

  if (!cardEl || !subjectEl || !levelEl || !titleEl || !btnEl) return;

  if (!nextItem) {
    cardEl.classList.add('next-step-spotlight--done');
    subjectEl.removeAttribute('data-subject-color');
    subjectEl.className = 'badge badge--success';
    subjectEl.innerHTML = '<i class="fa-solid fa-trophy" aria-hidden="true"></i> 100% Concluído';
    levelEl.hidden = true;
    titleEl.textContent = 'Parabéns, Camila! Você completou todas as 7 matérias!';
    btnEl.dataset.nextTopicId = '';
    btnEl.innerHTML = '<i class="fa-solid fa-route" aria-hidden="true"></i> <span>Revisar Trilha</span>';
    return;
  }

  cardEl.classList.remove('next-step-spotlight--done');
  subjectEl.className = 'badge badge--subject';
  subjectEl.setAttribute('data-subject-color', nextItem.subjectId);
  subjectEl.innerHTML = `<i class="${nextItem.subjectIcon}" aria-hidden="true"></i> ${nextItem.subjectShortName}`;

  levelEl.hidden = false;
  levelEl.outerHTML = renderLevelPill(nextItem.level, nextItem.levelLabel).replace(
    '<span class="level-pill',
    '<span id="hubNextLevel" class="level-pill'
  );

  titleEl.textContent = `Passo #${String(nextItem.sequenceNumber).padStart(2, '0')} — ${nextItem.title}`;
  btnEl.dataset.nextTopicId = nextItem.id;
  btnEl.innerHTML = '<i class="fa-solid fa-book-open-reader" aria-hidden="true"></i> <span>Estudar Agora</span>';
}

/* --- [Seção] Gerador Dinâmico da Fila Ordenada (Simples -> Complexo) --- */
function buildSequentialTrail(maxSimultaneous) {
  const orderedSubjects = [...SUBJECTS_DATA].sort((a, b) => a.priority - b.priority);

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

  return sequence.map((item, idx) => ({
    ...item,
    sequenceNumber: idx + 1,
    isCompleted: appState.completedIds.has(item.id)
  }));
}

/* --- [Seção] Feedback Motivacional ao Concluir Tópicos --- */
function showMotivationToast(topicId) {
  if (typeof Swal === 'undefined') return;

  const found = findTopicById(topicId);
  if (!found) return;

  const { subject } = found;
  const subjectDone = subject.topics.filter((t) => appState.completedIds.has(t.id)).length;
  const subjectTotal = subject.topics.length;
  const stats = getProgressStats();

  let title = `Boa! +1 etapa de ${subject.shortName}`;

  if (stats.overallPercent === 100) {
    title = 'Incrível! 100% do plano concluído!';
  } else if (subjectDone === subjectTotal) {
    title = `${subject.shortName} 100% dominada!`;
  }

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title,
    showConfirmButton: false,
    timer: 1900,
    timerProgressBar: true
  });
}

/* --- [Seção] Alternância de Conclusão de Tópico --- */
function toggleTopicCompletion(topicId) {
  const wasCompleted = appState.completedIds.has(topicId);

  if (wasCompleted) {
    appState.completedIds.delete(topicId);
  } else {
    appState.completedIds.add(topicId);
  }

  saveCompletedToStorage();
  updateAllProgressIndicators();
  updateHubSpotlight();

  if (!wasCompleted) {
    showMotivationToast(topicId);
  }

  if (appState.currentRoute === 'topicos') {
    renderTopicosView();
  } else if (appState.currentRoute === 'trilha') {
    renderTrilhaView();
  }

  if (appState.activeModalTopicId === topicId) {
    updateModalButtonState(topicId);
  }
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

/* === [CAPÍTULO] RENDERIZAÇÃO DA VIEW 1: TRILHA === */

function renderTrilhaView() {
  updateAllProgressIndicators();

  document.querySelectorAll('#simultaneousSelector .segmented-control__btn').forEach((btn) => {
    const count = parseInt(btn.dataset.count, 10);
    const isActive = count === appState.simultaneousCount;
    btn.classList.toggle('segmented-control__btn--active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  const hideCheckbox = document.getElementById('toggleHideCompleted');
  if (hideCheckbox) {
    hideCheckbox.checked = appState.hideCompleted;
  }

  const fullTrail = buildSequentialTrail(appState.simultaneousCount);
  const pendingItems = fullTrail.filter((item) => !item.isCompleted);

  const activeSubjects = [];
  for (const item of pendingItems) {
    if (!activeSubjects.some((s) => s.id === item.subjectId)) {
      activeSubjects.push({
        id: item.subjectId,
        name: item.subjectShortName,
        icon: item.subjectIcon
      });
    }
    if (activeSubjects.length >= appState.simultaneousCount) break;
  }

  const focusTagsContainer = document.getElementById('activeFocusTags');
  if (focusTagsContainer) {
    if (activeSubjects.length > 0) {
      focusTagsContainer.innerHTML = activeSubjects
        .map(
          (sub) => `
          <span class="focus-tag" data-subject-color="${sub.id}">
            <i class="${sub.icon}" aria-hidden="true"></i>
            <span>${sub.name}</span>
          </span>
        `
        )
        .join('');
    } else {
      focusTagsContainer.innerHTML = `<span class="badge badge--success"><i class="fa-solid fa-trophy" aria-hidden="true"></i> Todas concluídas!</span>`;
    }
  }

  const visibleItems = appState.hideCompleted ? pendingItems : fullTrail;
  const firstPendingId = pendingItems.length > 0 ? pendingItems[0].id : null;
  const timeline = document.getElementById('trilhaTimeline');

  if (!timeline) return;

  if (visibleItems.length === 0) {
    timeline.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon"><i class="fa-solid fa-trophy" aria-hidden="true"></i></div>
        <h3 class="empty-state__title">Parabéns, Camila! Tudo concluído.</h3>
        <p>Você finalizou 100% da trilha. Desative "Mostrar só o que falta" se quiser revisar algum assunto.</p>
      </div>
    `;
    return;
  }

  timeline.innerHTML = visibleItems
    .map((item) => {
      const isNext = item.id === firstPendingId;
      const cardClasses = [
        'step-card',
        item.isCompleted ? 'step-card--completed' : '',
        isNext ? 'step-card--next' : ''
      ]
        .filter(Boolean)
        .join(' ');

      const nextBadge = isNext
        ? `<span class="badge badge--success"><i class="fa-solid fa-play" aria-hidden="true"></i> Agora</span>`
        : '';

      return `
        <article class="${cardClasses}" data-subject-color="${item.subjectId}">
          <div class="step-card__main">
            <button
              type="button"
              class="check-btn ${item.isCompleted ? 'check-btn--done' : ''}"
              data-toggle-id="${item.id}"
              aria-pressed="${item.isCompleted}"
              aria-label="${item.isCompleted ? 'Desmarcar' : 'Concluir'} passo ${item.sequenceNumber}: ${item.title}"
            >
              <span class="check-btn__box" aria-hidden="true">
                ${item.isCompleted ? '<i class="fa-solid fa-check"></i>' : ''}
              </span>
              <span>${item.isCompleted ? 'Feito' : 'Marcar'}</span>
            </button>

            <div class="step-card__body" role="button" tabindex="0" data-open-modal="${item.id}">
              <div class="step-card__meta">
                <span class="step-card__sequence">#${String(item.sequenceNumber).padStart(2, '0')}</span>
                <span class="badge badge--subject" data-subject-color="${item.subjectId}">
                  <i class="${item.subjectIcon}" aria-hidden="true"></i>
                  ${item.subjectShortName}
                </span>
                ${renderLevelPill(item.level, item.levelLabel)}
                ${nextBadge}
              </div>
              <h3 class="step-card__title">${item.title}</h3>
            </div>
          </div>

          <div class="step-card__actions">
            <button type="button" class="topic-item__detail-btn" data-open-modal="${item.id}">
              <span>Ver roteiro</span>
              <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* === [CAPÍTULO] RENDERIZAÇÃO DA VIEW 2: MATÉRIAS / TÓPICOS === */

function ensureDefaultExpandedSubject() {
  if (appState.expandedSubjects.size > 0) return;

  const trail = buildSequentialTrail(appState.simultaneousCount);
  const nextPending = trail.find((t) => !t.isCompleted);
  if (nextPending) {
    appState.expandedSubjects.add(nextPending.subjectId);
  } else if (SUBJECTS_DATA.length > 0) {
    appState.expandedSubjects.add(SUBJECTS_DATA[0].id);
  }
}

function renderTopicosView() {
  ensureDefaultExpandedSubject();
  renderSubjectPills();
  renderSubjectBlocks();
}

function renderSubjectPills() {
  const container = document.getElementById('subjectFilterPills');
  if (!container) return;

  const allPill = `
    <button type="button" class="subject-pill ${appState.subjectFilter === 'todas' ? 'subject-pill--active' : ''}" data-subject="todas">
      <i class="fa-solid fa-border-all" aria-hidden="true"></i>
      <span>Todas (7)</span>
    </button>
  `;

  const subjectPills = SUBJECTS_DATA.map((s) => {
    const isActive = appState.subjectFilter === s.id;
    return `
      <button type="button" class="subject-pill ${isActive ? 'subject-pill--active' : ''}" data-subject="${s.id}" data-subject-color="${s.id}">
        <i class="${s.icon}" aria-hidden="true"></i>
        <span>${s.shortName}</span>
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
      const total = subject.topics.length;
      const done = subject.topics.filter((t) => appState.completedIds.has(t.id)).length;
      const percent = Math.round((done / total) * 100);
      const isOpen = appState.subjectFilter !== 'todas' || appState.expandedSubjects.has(subject.id);

      const firstPendingTopic = subject.topics.find((t) => !appState.completedIds.has(t.id));
      const firstPendingId = firstPendingTopic ? firstPendingTopic.id : null;

      const topicsHtml = subject.topics
        .map((topic) => {
          const isDone = appState.completedIds.has(topic.id);
          const isNext = topic.id === firstPendingId;

          const itemClasses = [
            'topic-item',
            isDone ? 'topic-item--completed' : '',
            isNext ? 'topic-item--next' : ''
          ]
            .filter(Boolean)
            .join(' ');

          const nextTag = isNext
            ? `<span class="badge badge--success"><i class="fa-solid fa-play" aria-hidden="true"></i> Próximo</span>`
            : '';

          return `
            <li class="${itemClasses}">
              <div class="topic-item__left">
                <button
                  type="button"
                  class="check-btn ${isDone ? 'check-btn--done' : ''}"
                  data-toggle-id="${topic.id}"
                  aria-pressed="${isDone}"
                  aria-label="${isDone ? 'Desmarcar' : 'Concluir'} ${topic.title}"
                >
                  <span class="check-btn__box" aria-hidden="true">
                    ${isDone ? '<i class="fa-solid fa-check"></i>' : ''}
                  </span>
                  <span>${isDone ? 'Feito' : 'Marcar'}</span>
                </button>

                <div class="topic-item__content" role="button" tabindex="0" data-open-modal="${topic.id}">
                  <div class="topic-item__title-row">
                    <span class="topic-item__order">Etapa ${String(topic.order).padStart(2, '0')}</span>
                    ${renderLevelPill(topic.level, topic.levelLabel)}
                    ${nextTag}
                  </div>
                  <h4 class="topic-item__title">${topic.title}</h4>
                </div>
              </div>

              <button type="button" class="topic-item__detail-btn" data-open-modal="${topic.id}">
                <span>Ver roteiro</span>
                <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </button>
            </li>
          `;
        })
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
                  <span>${done === total ? 'Concluída!' : 'Avanço'}</span>
                  <span>${done}/${total} (${percent}%)</span>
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

          <ul class="topic-list" ${isOpen ? '' : 'hidden'}>
            ${topicsHtml}
          </ul>
        </article>
      `;
    })
    .join('');
}

/* === [CAPÍTULO] RENDERIZAÇÃO DA VIEW 3: CONCURSOS === */

function getFilteredConcursos() {
  if (appState.concursosFilter === 'autorizados') {
    return CONCURSOS_LIST.filter((c) => c.status === 'autorizado');
  }
  if (appState.concursosFilter === 'administrativo') {
    return CONCURSOS_LIST.filter((c) => c.category === 'administrativo');
  }
  if (appState.concursosFilter === 'bancario') {
    return CONCURSOS_LIST.filter((c) => c.category === 'bancario');
  }
  return CONCURSOS_LIST;
}

function renderConcursosView() {
  const filteredConcursos = getFilteredConcursos();
  renderMatrixTable(filteredConcursos);
  renderMobileConcursosCards(filteredConcursos);
  renderIncidenceChart();
}

function renderMatrixTable(concursos) {
  const thead = document.getElementById('matrixTableHead');
  const tbody = document.getElementById('matrixTableBody');
  if (!thead || !tbody) return;

  thead.innerHTML = `
    <tr>
      <th>Matéria do Plano (7)</th>
      ${concursos.map((c) => `<th title="${c.role}">${c.name}</th>`).join('')}
      <th>Frequência</th>
    </tr>
  `;

  const rowsHtml = MATRIX_ROWS.map((row) => {
    const countInFilter = concursos.reduce((acc, c) => acc + (row.map[c.id] ? 1 : 0), 0);
    const cells = concursos
      .map((c) => {
        const hasSubject = row.map[c.id];
        return hasSubject
          ? `<td><i class="fa-solid fa-circle-check matrix-table__status--yes" aria-label="Cai na prova"></i></td>`
          : `<td><i class="fa-solid fa-minus matrix-table__status--no" aria-label="Não cai"></i></td>`;
      })
      .join('');

    return `
      <tr>
        <td>
          <span class="badge badge--subject" data-subject-color="${row.subjectId}">${row.subject}</span>
        </td>
        ${cells}
        <td>${countInFilter} / ${concursos.length}</td>
      </tr>
    `;
  }).join('');

  const adherenceRowHtml = `
    <tr class="matrix-table__row--highlight">
      <td>Quantas das 7 caem</td>
      ${concursos
        .map((c) => {
          const totalForExam = MATRIX_ROWS.reduce((acc, row) => acc + (row.map[c.id] ? 1 : 0), 0);
          return `<td>${renderAdherenceMeter(totalForExam, 7)}</td>`;
        })
        .join('')}
      <td>—</td>
    </tr>
  `;

  const vagasRowHtml = `
    <tr class="matrix-table__row--highlight">
      <td>Vagas previstas (DF)</td>
      ${concursos.map((c) => `<td>${c.vagas}</td>`).join('')}
      <td>—</td>
    </tr>
  `;

  tbody.innerHTML = rowsHtml + adherenceRowHtml + vagasRowHtml;
}

function renderMobileConcursosCards(concursos) {
  const container = document.getElementById('mobileConcursosList');
  if (!container) return;

  container.innerHTML = concursos
    .map((c) => {
      const activeRows = MATRIX_ROWS.filter((row) => row.map[c.id]);
      const badgeClass = c.status === 'autorizado' ? 'badge--success' : 'badge--neutral';

      return `
        <article class="concurso-mobile-card">
          <div class="concurso-mobile-card__top">
            <h3 class="concurso-mobile-card__title">${c.name}</h3>
            <span class="badge ${badgeClass}">${c.statusLabel}</span>
          </div>
          <p class="concurso-mobile-card__role">${c.role}</p>
          <div class="concurso-mobile-card__meta">
            <span><i class="fa-solid fa-users" aria-hidden="true"></i> ${c.vagas}</span>
            ${renderAdherenceMeter(activeRows.length, 7)}
          </div>
          <div class="concurso-mobile-card__subjects">
            ${activeRows
              .map(
                (row) =>
                  `<span class="concurso-mobile-card__tag" data-subject-color="${row.subjectId}">${row.shortLabel}</span>`
              )
              .join('')}
          </div>
        </article>
      `;
    })
    .join('');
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
  const textColor = isDark ? '#CBD5E1' : '#334155';
  const gridColor = isDark ? 'rgba(51, 65, 85, 0.55)' : 'rgba(203, 213, 225, 0.7)';

  const sortedRows = [...MATRIX_ROWS]
    .map((row) => ({
      subjectId: row.subjectId,
      label: row.shortLabel,
      count: CONCURSOS_LIST.reduce((acc, c) => acc + (row.map[c.id] ? 1 : 0), 0)
    }))
    .sort((a, b) => b.count - a.count);

  const barColors = sortedRows.map((r) => {
    const palette = SUBJECT_COLORS[r.subjectId];
    return palette ? (isDark ? palette.dark : palette.light) : '#4F46E5';
  });

  appState.chartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: sortedRows.map((r) => r.label),
      datasets: [
        {
          label: 'Provas que cobram (de 10)',
          data: sortedRows.map((r) => r.count),
          backgroundColor: barColors,
          borderRadius: 10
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

/* === [CAPÍTULO] MODAL / BOTTOM SHEET DE ROTEIRO DO TÓPICO === */

function openTopicModal(topicId) {
  const result = findTopicById(topicId);
  if (!result) return;

  const { topic, subject } = result;
  appState.activeModalTopicId = topicId;

  const backdrop = document.getElementById('topicModalBackdrop');
  const subjectBadge = document.getElementById('modalSubjectBadge');
  const levelBadge = document.getElementById('modalLevelBadge');
  const titleEl = document.getElementById('modalTopicTitle');
  const descEl = document.getElementById('modalTopicDesc');
  const listEl = document.getElementById('modalSubtopicsList');

  subjectBadge.className = 'badge badge--subject';
  subjectBadge.setAttribute('data-subject-color', subject.id);
  subjectBadge.innerHTML = `<i class="${subject.icon}" aria-hidden="true"></i> ${subject.name}`;

  if (levelBadge) {
    levelBadge.outerHTML = renderLevelPill(topic.level, `Nível: ${topic.levelLabel}`).replace(
      '<span class="level-pill',
      '<span id="modalLevelBadge" class="level-pill'
    );
  }

  titleEl.textContent = topic.title;
  descEl.textContent = topic.summary;

  listEl.innerHTML = topic.subtopics.map((sub) => `<li>${sub}</li>`).join('');

  updateModalButtonState(topicId);

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closeTopicModal() {
  const backdrop = document.getElementById('topicModalBackdrop');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
  appState.activeModalTopicId = null;
}

function updateModalButtonState(topicId) {
  const btn = document.getElementById('btnModalToggleComplete');
  if (!btn) return;

  const isDone = appState.completedIds.has(topicId);
  if (isDone) {
    btn.classList.add('btn-primary--completed');
    btn.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> <span>Já estudei! (Clique para desmarcar)</span>`;
  } else {
    btn.classList.remove('btn-primary--completed');
    btn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i> <span>Marcar como Estudado</span>`;
  }
}

/* === [CAPÍTULO] INICIALIZAÇÃO E EVENTOS DO DOM === */

document.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  updateAllProgressIndicators();
  updateHubSpotlight();

  // Tratamento gracioso caso avatar.jpeg não exista no ambiente de teste
  const hubAvatarImg = document.getElementById('hubAvatarImg');
  const hubAvatarWrap = document.getElementById('hubAvatarWrap');
  if (hubAvatarImg && hubAvatarWrap) {
    hubAvatarImg.addEventListener('error', () => {
      hubAvatarWrap.innerHTML = '<i class="fa-solid fa-user hub__avatar-fallback" aria-hidden="true"></i>';
    });
  }

  // Botão de Ação Imediata no Hub (1 clique para estudar)
  const btnHubStartNext = document.getElementById('btnHubStartNext');
  if (btnHubStartNext) {
    btnHubStartNext.addEventListener('click', () => {
      const nextId = btnHubStartNext.dataset.nextTopicId;
      if (nextId) {
        openTopicModal(nextId);
      } else {
        navigateTo('trilha');
      }
    });
  }

  // Cartões do Hub, Abas Desktop, Barra Mobile e Voltar ao Início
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

  // Alternador de Tema
  const btnToggleTheme = document.getElementById('btnToggleTheme');
  if (btnToggleTheme) {
    btnToggleTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Gaveta Expansível das 7 Matérias na Trilha
  const btnToggleSubjectsProgress = document.getElementById('btnToggleSubjectsProgress');
  const subjectProgressDrawer = document.getElementById('subjectProgressDrawer');
  if (btnToggleSubjectsProgress && subjectProgressDrawer) {
    btnToggleSubjectsProgress.addEventListener('click', () => {
      const willOpen = subjectProgressDrawer.hidden;
      subjectProgressDrawer.hidden = !willOpen;
      btnToggleSubjectsProgress.setAttribute('aria-expanded', String(willOpen));
      const labelSpan = btnToggleSubjectsProgress.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = willOpen ? 'Ocultar avanço por matéria' : 'Ver avanço por matéria';
      }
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
              • Foco em provas de nível médio em Brasília/DF.<br>
              • Não exigem CNH nem curso técnico.<br>
              • A tabela mostra como as suas 7 matérias aparecem nesses editais.
            </p>
          `,
          icon: 'info',
          confirmButtonText: 'Entendi!',
          confirmButtonColor: '#4F46E5'
        });
      }
    });
  }

  // Filtro da View Concursos
  const concursosFilter = document.getElementById('concursosFilter');
  if (concursosFilter) {
    concursosFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      appState.concursosFilter = btn.dataset.filter;
      concursosFilter.querySelectorAll('.segmented-control__btn').forEach((b) => {
        b.classList.toggle('segmented-control__btn--active', b === btn);
      });
      renderConcursosView();
    });
  }

  // Filtro de Disciplina na View Matérias
  const subjectPills = document.getElementById('subjectFilterPills');
  if (subjectPills) {
    subjectPills.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-subject]');
      if (!pill) return;
      appState.subjectFilter = pill.dataset.subject;
      renderTopicosView();
    });
  }

  // Seletor de Quantidade Simultânea na Trilha
  const simultaneousSelector = document.getElementById('simultaneousSelector');
  if (simultaneousSelector) {
    simultaneousSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-count]');
      if (!btn) return;
      appState.simultaneousCount = parseInt(btn.dataset.count, 10);
      savePreferencesToStorage();
      updateHubSpotlight();
      renderTrilhaView();
    });
  }

  // Interruptor Mostrar Só o Que Falta na Trilha
  const toggleHideCompleted = document.getElementById('toggleHideCompleted');
  if (toggleHideCompleted) {
    toggleHideCompleted.addEventListener('change', (e) => {
      appState.hideCompleted = e.target.checked;
      savePreferencesToStorage();
      renderTrilhaView();
    });
  }

  // Botão Zerar Progresso com Confirmação
  const btnResetProgress = document.getElementById('btnResetProgress');
  if (btnResetProgress) {
    btnResetProgress.addEventListener('click', () => {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Zerar todo o progresso?',
          text: 'Todos os tópicos voltarão para pendente.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#E11D48',
          cancelButtonColor: '#64748B',
          confirmButtonText: 'Sim, zerar tudo',
          cancelButtonText: 'Cancelar'
        }).then((result) => {
          if (result.isConfirmed) {
            appState.completedIds.clear();
            saveCompletedToStorage();
            updateHubSpotlight();
            renderTrilhaView();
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

  // Delegação Global no Conteúdo Principal (Acordeão, Botão Marcar e Modal)
  const mainArea = document.getElementById('mainArea');
  if (mainArea) {
    mainArea.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-id]');
      if (toggleBtn) {
        toggleTopicCompletion(toggleBtn.dataset.toggleId);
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
        return;
      }

      const modalTrigger = e.target.closest('[data-open-modal]');
      if (modalTrigger) {
        openTopicModal(modalTrigger.dataset.openModal);
      }
    });

    mainArea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const modalTrigger = e.target.closest('[data-open-modal]');
        if (modalTrigger) {
          e.preventDefault();
          openTopicModal(modalTrigger.dataset.openModal);
        }
      }
    });
  }

  // Eventos do Modal / Bottom Sheet
  const btnCloseModal = document.getElementById('btnCloseModal');
  const modalBackdrop = document.getElementById('topicModalBackdrop');
  const btnModalToggleComplete = document.getElementById('btnModalToggleComplete');

  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', closeTopicModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeTopicModal();
      }
    });
  }

  if (btnModalToggleComplete) {
    btnModalToggleComplete.addEventListener('click', () => {
      if (appState.activeModalTopicId) {
        toggleTopicCompletion(appState.activeModalTopicId);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appState.activeModalTopicId) {
      closeTopicModal();
    }
  });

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