export type SubjectId = 'especificos' | 'joinville' | 'portugues' | 'matematica';

export type ResourceKind = 'Lei Oficial' | 'Curso Grátis' | 'Questões & Provas' | 'Apostila & Resumo' | 'Vídeo-aula';

export interface FreeResource {
  id: string;
  subjectId: SubjectId | 'geral';
  title: string;
  provider: string;
  kind: ResourceKind;
  description: string;
  url: string;
  highlight?: string;
}

export interface SyllabusTopic {
  id: string;
  subjectId: SubjectId;
  title: string;
  details: string;
  priority: 'Alta' | 'Média';
  resourceIds: string[];
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  questions: number;
  weight: number;
  maxPoints: number;
  sharePercent: number;
  studyTip: string;
}

export interface StudyBlock {
  id: string;
  subjectId: SubjectId;
  activityType: 'Teoria e Lei Seca' | 'Questões Comentadas' | 'Revisão Ativa' | 'Simulado';
  title: string;
  focusTopic: string;
  durationMinutes: number;
  resourceIds: string[];
}

export interface StudyDay {
  dayIndex: number;
  dayName: string;
  shortDay: string;
  blocks: StudyBlock[];
}

export interface StudyWeek {
  weekNumber: number;
  phaseTitle: string;
  objective: string;
  days: StudyDay[];
}

export interface ScheduleConfig {
  totalWeeks: 8 | 12;
  hoursPerDay: 2 | 3 | 4;
  daysPerWeek: 5 | 6 | 7;
}

export interface TafRequirement {
  id: string;
  stage: string;
  title: string;
  criteria: string;
  preparationTip: string;
}

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'especificos',
    name: 'Conhecimentos Específicos (Legislação e Direito)',
    shortName: 'Legislação e Direito',
    questions: 15,
    weight: 4,
    maxPoints: 60,
    sharePercent: 60,
    studyTip:
      'Responde por 60% da pontuação total da prova. Priorize leitura diária da lei seca (Lei 13.022/14, LC 397/13, LC 266/08, Arts. 5º e 144 da CF/88 e Crimes contra a Administração Pública).'
  },
  {
    id: 'joinville',
    name: 'História e Geografia de Joinville e Atualidades',
    shortName: 'Joinville e Atualidades',
    questions: 10,
    weight: 2,
    maxPoints: 20,
    sharePercent: 20,
    studyTip:
      'Segunda maior fatia da prova. Estude a fundação da Colônia Dona Francisca (1851), os ciclos econômicos, bacias hidrográficas, bairros e os fatos recentes de Santa Catarina e do Brasil.'
  },
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    questions: 5,
    weight: 2,
    maxPoints: 10,
    sharePercent: 10,
    studyTip:
      'O Instituto AOCP cobra fortemente interpretação textual, coesão, regência, crase e sintaxe do período composto. Resolva baterias curtas de questões da banca.'
  },
  {
    id: 'matematica',
    name: 'Matemática',
    shortName: 'Matemática',
    questions: 5,
    weight: 2,
    maxPoints: 10,
    sharePercent: 10,
    studyTip:
      'Garanta pontos rápidos dominando razão e proporção, regra de três, porcentagem, equações, sistemas de medidas e geometria básica antes de avançar para combinatória e trigonometria.'
  }
];

export const FREE_RESOURCES: FreeResource[] = [
  {
    id: 'res-lei-13022',
    subjectId: 'especificos',
    title: 'Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014)',
    provider: 'Portal da Legislação · Planalto',
    kind: 'Lei Oficial',
    description: 'Texto integral atualizado com princípios, competências gerais e específicas, criação, controle e prerrogativas das GMs.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm',
    highlight: 'Leitura obrigatória'
  },
  {
    id: 'res-lc-397',
    subjectId: 'especificos',
    title: 'Criação da Guarda Municipal de Joinville (LC nº 397/2013)',
    provider: 'Leis Municipais · Joinville',
    kind: 'Lei Oficial',
    description: 'Legislação municipal que instituiu a Guarda Municipal de Joinville, sua estrutura organizacional e alterações recentes.',
    url: 'https://leismunicipais.com.br/a/sc/j/joinville/lei-complementar/2013/40/397/lei-complementar-n-397-2013-cria-a-guarda-municipal-de-joinville-e-da-outras-providencias',
    highlight: 'Lei local chave'
  },
  {
    id: 'res-lc-266',
    subjectId: 'especificos',
    title: 'Estatuto dos Servidores de Joinville (LC nº 266/2008)',
    provider: 'Leis Municipais · Joinville',
    kind: 'Lei Oficial',
    description: 'Regime jurídico dos servidores públicos municipais de Joinville: provimento, estágio probatório, direitos, deveres e penalidades.',
    url: 'https://leismunicipais.com.br/estatuto-do-servidor-funcionario-publico-joinville-sc'
  },
  {
    id: 'res-lom-joinville',
    subjectId: 'especificos',
    title: 'Lei Orgânica do Município de Joinville (LOM)',
    provider: 'Leis Municipais · Joinville',
    kind: 'Lei Oficial',
    description: 'Norma fundamental do município: competências municipais, organização dos poderes Executivo e Legislativo e segurança cidadã.',
    url: 'https://leismunicipais.com.br/lei-organica-joinville-sc'
  },
  {
    id: 'res-cf88',
    subjectId: 'especificos',
    title: 'Constituição Federal de 1988 (Arts. 5º, 37 e 144)',
    provider: 'Portal da Legislação · Planalto',
    kind: 'Lei Oficial',
    description: 'Direitos e garantias fundamentais, princípios da Administração Pública e capítulo da Segurança Pública (§8º do Art. 144).',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
  },
  {
    id: 'res-cp',
    subjectId: 'especificos',
    title: 'Código Penal — Crimes contra a Administração Pública',
    provider: 'Portal da Legislação · Planalto',
    kind: 'Lei Oficial',
    description: 'Arts. 312 a 327 (peculato, concussão, corrupção passiva, prevaricação) e crimes praticados por particular contra a Administração.',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'
  },
  {
    id: 'res-lei-10826',
    subjectId: 'especificos',
    title: 'Estatuto do Desarmamento (Lei nº 10.826/2003)',
    provider: 'Portal da Legislação · Planalto',
    kind: 'Lei Oficial',
    description: 'Regras do SINARM, porte funcional para guardas municipais (Art. 6º) e crimes previstos na legislação de armas.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm'
  },
  {
    id: 'res-lei-13675',
    subjectId: 'especificos',
    title: 'Lei do SUSP — Sistema Único de Segurança Pública (Lei nº 13.675/2018)',
    provider: 'Portal da Legislação · Planalto',
    kind: 'Lei Oficial',
    description: 'Integração operacional entre órgãos de segurança pública e diretrizes da Política Nacional de Segurança Pública.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13675.htm'
  },
  {
    id: 'res-kultivi-direito',
    subjectId: 'especificos',
    title: 'Cursos Gratuitos de Direito Constitucional e Administrativo',
    provider: 'Kultivi Concursos',
    kind: 'Curso Grátis',
    description: 'Videoaulas completas e apostilas em PDF gratuitas com foco em concursos públicos de carreiras policiais e administrativas.',
    url: 'https://kultivi.com/cursos/concursos',
    highlight: 'Videoaulas + PDF'
  },
  {
    id: 'res-evg-enap',
    subjectId: 'especificos',
    title: 'Trilhas de Direito Administrativo e Ética no Serviço Público',
    provider: 'Escola Virtual.Gov (ENAP)',
    kind: 'Curso Grátis',
    description: 'Cursos oficiais gratuitos do Governo Federal sobre atos administrativos, agentes públicos e improbidade.',
    url: 'https://www.escolavirtual.gov.br/'
  },
  {
    id: 'res-pref-historia',
    subjectId: 'joinville',
    title: 'Portal Oficial da Prefeitura — História e Dados de Joinville',
    provider: 'Prefeitura de Joinville',
    kind: 'Apostila & Resumo',
    description: 'Acervo oficial sobre fundação da Colônia Dona Francisca, desenvolvimento industrial, cultura e estrutura da SEPROT.',
    url: 'https://www.joinville.sc.gov.br/institucional/seprot/',
    highlight: 'Fonte oficial'
  },
  {
    id: 'res-ibge-joinville',
    subjectId: 'joinville',
    title: 'Panorama Geográfico, Demográfico e Econômico de Joinville',
    provider: 'IBGE Cidades',
    kind: 'Apostila & Resumo',
    description: 'Indicadores oficiais atualizados de população, território, PIB, IDH, educação e histórico completo do município.',
    url: 'https://cidades.ibge.gov.br/brasil/sc/joinville/panorama'
  },
  {
    id: 'res-yt-joinville',
    subjectId: 'joinville',
    title: 'Aulas de História e Geografia de Joinville para Concursos',
    provider: 'YouTube Educacional',
    kind: 'Vídeo-aula',
    description: 'Seleção de aulas gratuitas sobre colonização, bairros, relevo, hidrografia e economia de Joinville voltadas a provas.',
    url: 'https://www.youtube.com/results?search_query=historia+e+geografia+de+joinville+para+concursos'
  },
  {
    id: 'res-agencia-brasil',
    subjectId: 'joinville',
    title: 'Atualidades Nacionais e Regionais (Segurança, Economia e Política)',
    provider: 'Agência Brasil · EBC',
    kind: 'Apostila & Resumo',
    description: 'Cobertura jornalística pública gratuita sem paywall para acompanhar fatos relevantes do Brasil e de Santa Catarina.',
    url: 'https://agenciabrasil.ebc.com.br/'
  },
  {
    id: 'res-kultivi-portugues',
    subjectId: 'portugues',
    title: 'Curso Completo de Língua Portuguesa para Concursos',
    provider: 'Kultivi Concursos',
    kind: 'Curso Grátis',
    description: 'Aulas gratuitas cobrindo morfologia, sintaxe, concordância, regência, crase e interpretação textual.',
    url: 'https://kultivi.com/cursos/concursos'
  },
  {
    id: 'res-todamateria-pt',
    subjectId: 'portugues',
    title: 'Guia de Gramática, Ortografia, Crase e Pontuação',
    provider: 'Toda Matéria',
    kind: 'Apostila & Resumo',
    description: 'Resumos objetivos com exemplos práticos e exercícios comentados de cada tópico gramatical do edital.',
    url: 'https://www.todamateria.com.br/lingua-portuguesa/'
  },
  {
    id: 'res-yt-aocp-pt',
    subjectId: 'portugues',
    title: 'Questões Comentadas de Português — Banca Instituto AOCP',
    provider: 'YouTube Educacional',
    kind: 'Vídeo-aula',
    description: 'Resolução passo a passo de provas anteriores da banca Instituto AOCP para entender o padrão de cobrança.',
    url: 'https://www.youtube.com/results?search_query=portugues+instituto+aocp+questoes+comentadas'
  },
  {
    id: 'res-khan-math',
    subjectId: 'matematica',
    title: 'Matemática Básica, Álgebra, Geometria e Probabilidade',
    provider: 'Khan Academy Brasil',
    kind: 'Curso Grátis',
    description: 'Plataforma 100% gratuita com vídeo-aulas curtas e exercícios interativos de fixação passo a passo.',
    url: 'https://pt.khanacademy.org/math',
    highlight: 'Exercícios interativos'
  },
  {
    id: 'res-yt-aocp-mat',
    subjectId: 'matematica',
    title: 'Matemática para Concursos — Banca Instituto AOCP',
    provider: 'YouTube Educacional',
    kind: 'Vídeo-aula',
    description: 'Aulas focadas em porcentagem, regra de três, PA/PG, equações e análise combinatória no estilo da banca.',
    url: 'https://www.youtube.com/results?search_query=matematica+instituto+aocp+questoes+resolvidas'
  },
  {
    id: 'res-pci-provas',
    subjectId: 'geral',
    title: 'Provas Anteriores de Guarda Municipal em PDF (Com Gabarito)',
    provider: 'PCI Concursos',
    kind: 'Questões & Provas',
    description: 'Acervo gratuito de cadernos de prova e gabaritos anteriores de concursos de Guarda Municipal de todo o Brasil.',
    url: 'https://www.pciconcursos.com.br/provas/guarda-municipal',
    highlight: 'Simulados reais'
  },
  {
    id: 'res-instituto-aocp',
    subjectId: 'geral',
    title: 'Portal Oficial da Banca Instituto AOCP (Editais e Provas)',
    provider: 'Instituto AOCP',
    kind: 'Questões & Provas',
    description: 'Acompanhamento de publicações oficiais, comunicados, editais e cadernos de provas aplicados pela banca organizadora.',
    url: 'https://www.institutoaocp.org.br/'
  }
];

export const SYLLABUS_TOPICS: SyllabusTopic[] = [
  // Conhecimentos Específicos
  {
    id: 'top-esp-1',
    subjectId: 'especificos',
    title: 'Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais)',
    details: 'Princípios mínimos, competências gerais e específicas (Arts. 4º e 5º), criação, requisitos de ingresso, capacitação, controle (Corregedoria e Ouvidoria) e prerrogativas.',
    priority: 'Alta',
    resourceIds: ['res-lei-13022', 'res-pci-provas']
  },
  {
    id: 'top-esp-2',
    subjectId: 'especificos',
    title: 'Lei Complementar Municipal nº 397/2013 (Guarda Municipal de Joinville)',
    details: 'Criação da GMJ, vinculação à SEPROT, atribuições operacionais no município, carreira, regime disciplinar e atualizações legislativas.',
    priority: 'Alta',
    resourceIds: ['res-lc-397', 'res-pref-historia']
  },
  {
    id: 'top-esp-3',
    subjectId: 'especificos',
    title: 'Estatuto dos Servidores (LC nº 266/2008) e Lei Orgânica de Joinville',
    details: 'Formas de provimento, posse e exercício, estágio probatório, licenças, direitos, deveres, proibições e processo administrativo disciplinar.',
    priority: 'Alta',
    resourceIds: ['res-lc-266', 'res-lom-joinville']
  },
  {
    id: 'top-esp-4',
    subjectId: 'especificos',
    title: 'Direito Constitucional (Princípios, Direitos Fundamentais e Art. 144)',
    details: 'Art. 1º ao 4º, Art. 5º (direitos e garantias individuais), Art. 37 (LIMPE e cargos públicos) e Art. 144 (§8º sobre Guardas Municipais).',
    priority: 'Alta',
    resourceIds: ['res-cf88', 'res-kultivi-direito']
  },
  {
    id: 'top-esp-5',
    subjectId: 'especificos',
    title: 'Direito Administrativo (Atos, Poderes e Controle da Administração)',
    details: 'Regime jurídico administrativo, poder de polícia, poder hierárquico e disciplinar, requisitos e atributos do ato administrativo.',
    priority: 'Alta',
    resourceIds: ['res-kultivi-direito', 'res-evg-enap']
  },
  {
    id: 'top-esp-6',
    subjectId: 'especificos',
    title: 'Direito Penal (Crimes contra a Administração Pública)',
    details: 'Peculato, concussão, corrupção passiva, prevaricação, desacato, desobediência e resistência (Arts. 312 a 333 do Código Penal).',
    priority: 'Alta',
    resourceIds: ['res-cp', 'res-pci-provas']
  },
  {
    id: 'top-esp-7',
    subjectId: 'especificos',
    title: 'Estatuto do Desarmamento (Lei nº 10.826/2003) e SUSP (Lei nº 13.675/2018)',
    details: 'Porte funcional das Guardas Municipais (Art. 6º, III e §3º), crimes de posse/porte ilegal e integração no Sistema Único de Segurança Pública.',
    priority: 'Média',
    resourceIds: ['res-lei-10826', 'res-lei-13675']
  },

  // História e Geografia de Joinville e Atualidades
  {
    id: 'top-joi-1',
    subjectId: 'joinville',
    title: 'História de Joinville: Fundação e Imigração (1851)',
    details: 'Colônia Dona Francisca, dote da Princesa Francisca, Príncipe de Joinville, Sociedade Colonizadora Hamburguesa e chegada da Barca Colon.',
    priority: 'Alta',
    resourceIds: ['res-pref-historia', 'res-ibge-joinville', 'res-yt-joinville']
  },
  {
    id: 'top-joi-2',
    subjectId: 'joinville',
    title: 'Ciclos Econômicos, Industrialização e Cultura Joinvilense',
    details: 'Erva-mate, setor têxtil, metalmecânico ("Manchester Catarinense"), Festival de Dança, Festa das Flores e patrimônio histórico.',
    priority: 'Alta',
    resourceIds: ['res-pref-historia', 'res-yt-joinville']
  },
  {
    id: 'top-joi-3',
    subjectId: 'joinville',
    title: 'Geografia Física, Urbana e Demográfica de Joinville',
    details: 'Localização no Norte Catarinense, Serra do Mar, Rio Cachoeira, Baía da Babitonga, clima subtropical, bairros e eixos rodoviários (BR-101).',
    priority: 'Alta',
    resourceIds: ['res-ibge-joinville', 'res-yt-joinville']
  },
  {
    id: 'top-joi-4',
    subjectId: 'joinville',
    title: 'Atualidades Locais, Estaduais (SC) e Nacionais',
    details: 'Acontecimentos relevantes em segurança pública municipal, infraestrutura urbana, meio ambiente e políticas públicas recentes.',
    priority: 'Média',
    resourceIds: ['res-agencia-brasil', 'res-pref-historia']
  },

  // Língua Portuguesa
  {
    id: 'top-por-1',
    subjectId: 'portugues',
    title: 'Interpretação Textual, Tipologia e Coesão/Coerência',
    details: 'Compreensão literal e inferencial, gêneros textuais, elementos de referenciação, conectivos e reescrita de frases no padrão AOCP.',
    priority: 'Alta',
    resourceIds: ['res-kultivi-portugues', 'res-yt-aocp-pt']
  },
  {
    id: 'top-por-2',
    subjectId: 'portugues',
    title: 'Ortografia Oficial, Acentuação Gráfica e Pontuação',
    details: 'Novo Acordo Ortográfico, uso dos porquês, regras de acentuação (proparoxítonas, paroxítonas, hiatos) e emprego de vírgula e ponto e vírgula.',
    priority: 'Alta',
    resourceIds: ['res-todamateria-pt', 'res-kultivi-portugues']
  },
  {
    id: 'top-por-3',
    subjectId: 'portugues',
    title: 'Morfologia e Funções Sintáticas da Oração',
    details: 'Classes de palavras, colocação pronominal, sujeito, predicado, complementos verbais e orações coordenadas/subordinadas.',
    priority: 'Média',
    resourceIds: ['res-kultivi-portugues', 'res-todamateria-pt']
  },
  {
    id: 'top-por-4',
    subjectId: 'portugues',
    title: 'Concordância, Regência Verbal/Nominal e Crase',
    details: 'Casos especiais de concordância verbal e nominal, transitividade de verbos cobrados pela banca e uso obrigatório/proibido da crase.',
    priority: 'Alta',
    resourceIds: ['res-todamateria-pt', 'res-yt-aocp-pt']
  },

  // Matemática
  {
    id: 'top-mat-1',
    subjectId: 'matematica',
    title: 'Conjuntos Numéricos, Razão, Proporção e Porcentagem',
    details: 'Operações com frações e decimais, regra de três simples e composta, juros simples/compostos e sistemas de medidas.',
    priority: 'Alta',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    id: 'top-mat-2',
    subjectId: 'matematica',
    title: 'Álgebra, Equações, Funções e Progressões (PA e PG)',
    details: 'Equações de 1º e 2º grau, sistemas lineares, função afim e quadrática, sequências numéricas e polinômios.',
    priority: 'Média',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    id: 'top-mat-3',
    subjectId: 'matematica',
    title: 'Geometria Plana, Espacial e Trigonometria Básica',
    details: 'Áreas e perímetros de figuras planas, volume de sólidos, Teorema de Pitágoras e razões trigonométricas no triângulo retângulo.',
    priority: 'Média',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    id: 'top-mat-4',
    subjectId: 'matematica',
    title: 'Análise Combinatória, Probabilidade e Estatística',
    details: 'Princípio fundamental da contagem, arranjo, combinação, cálculo de probabilidade, média/mediana e leitura de tabelas e gráficos.',
    priority: 'Média',
    resourceIds: ['res-khan-math', 'res-pci-provas']
  }
];

export const TAF_STAGES: TafRequirement[] = [
  {
    id: 'taf-1',
    stage: '1ª Etapa · Prova Objetiva',
    title: '35 Questões (Múltipla Escolha A–E)',
    criteria: '100 pontos totais: 60 pts em Específicos (peso 4), 20 pts em Joinville/Atualidades, 10 pts em Português e 10 pts em Matemática.',
    preparationTip: 'Garanta nota alta nas 15 questões de Legislação: cada acerto vale 4 pontos (o dobro das demais matérias).'
  },
  {
    id: 'taf-2',
    stage: '2ª Etapa · Teste de Aptidão Física (TAF)',
    title: 'Resistência Aeróbica, Força Muscular e Agilidade',
    criteria: 'Historicamente exige corrida de 12 minutos (ou 2.400m), flexão de braços na barra fixa/solo, flexão abdominal e teste de impulsão/shuttle run conforme edital.',
    preparationTip: 'Comece o condicionamento físico desde a Semana 1 (3x por semana, 40 min) para evitar lesões na reta final pós-prova.'
  },
  {
    id: 'taf-3',
    stage: '3ª Etapa · Avaliação Psicológica e Exames Médicos',
    title: 'Aptidão Mental, Toxicológico e Saúde Ocupacional',
    criteria: 'Exame psicotécnico compatível com o perfil profissiográfico do cargo armado e exames clínicos/laboratoriais completos.',
    preparationTip: 'Mantenha regularidade de sono, hidratação e organize com antecedência seu histórico de vacinação e documentação pessoal.'
  },
  {
    id: 'taf-4',
    stage: '4ª Etapa · Investigação Social e Curso de Formação',
    title: 'Idoneidade Moral e Formação Técnico-Profissional',
    criteria: 'Comprovação de antecedentes, CNH categoria AB ou B (conforme exigência do edital) e conclusão do Curso de Formação da GMJ.',
    preparationTip: 'Verifique a regularidade da sua CNH, título de eleitor e certidões negativas antes mesmo da publicação do edital.'
  }
];

const WEEK_DAYS_FULL = [
  { dayName: 'Segunda-feira', shortDay: 'Seg' },
  { dayName: 'Terça-feira', shortDay: 'Ter' },
  { dayName: 'Quarta-feira', shortDay: 'Qua' },
  { dayName: 'Quinta-feira', shortDay: 'Qui' },
  { dayName: 'Sexta-feira', shortDay: 'Sex' },
  { dayName: 'Sábado', shortDay: 'Sáb' },
  { dayName: 'Domingo', shortDay: 'Dom' }
];

interface FocusUnit {
  subjectId: SubjectId;
  title: string;
  focusTopic: string;
  resourceIds: string[];
}

const SPECIFIC_UNITS: FocusUnit[] = [
  {
    subjectId: 'especificos',
    title: 'Estatuto Geral das Guardas (Lei 13.022/2014)',
    focusTopic: 'Princípios mínimos, competências (Arts. 4º e 5º) e exigências de criação.',
    resourceIds: ['res-lei-13022', 'res-pci-provas']
  },
  {
    subjectId: 'especificos',
    title: 'Controle, Prerrogativas e Ingresso (Lei 13.022/2014)',
    focusTopic: 'Arts. 10 a 22: Corregedoria, Ouvidoria, porte de arma e capacitação.',
    resourceIds: ['res-lei-13022', 'res-lei-10826']
  },
  {
    subjectId: 'especificos',
    title: 'Guarda Municipal de Joinville (LC nº 397/2013)',
    focusTopic: 'Estrutura da GMJ na SEPROT, atribuições municipais e regime da carreira.',
    resourceIds: ['res-lc-397', 'res-pref-historia']
  },
  {
    subjectId: 'especificos',
    title: 'Estatuto dos Servidores de Joinville (LC nº 266/2008)',
    focusTopic: 'Posse, exercício, estágio probatório, deveres, proibições e penalidades.',
    resourceIds: ['res-lc-266', 'res-lom-joinville']
  },
  {
    subjectId: 'especificos',
    title: 'Lei Orgânica de Joinville (LOM)',
    focusTopic: 'Competências do Município, servidores públicos municipais e segurança cidadã.',
    resourceIds: ['res-lom-joinville', 'res-lc-266']
  },
  {
    subjectId: 'especificos',
    title: 'Direito Constitucional — Art. 5º e Art. 144 da CF/88',
    focusTopic: 'Direitos e garantias individuais, inviolabilidades e Segurança Pública (§8º).',
    resourceIds: ['res-cf88', 'res-kultivi-direito']
  },
  {
    subjectId: 'especificos',
    title: 'Direito Administrativo — Princípios, Poderes e Atos',
    focusTopic: 'Art. 37 da CF (LIMPE), poder de polícia, hierárquico e atributos dos atos.',
    resourceIds: ['res-kultivi-direito', 'res-evg-enap']
  },
  {
    subjectId: 'especificos',
    title: 'Direito Penal — Crimes Funcionais (Arts. 312 a 327 CP)',
    focusTopic: 'Peculato, concussão, corrupção passiva, prevaricação e conceito de funcionário público.',
    resourceIds: ['res-cp', 'res-pci-provas']
  },
  {
    subjectId: 'especificos',
    title: 'Desarmamento (Lei 10.826/03) e SUSP (Lei 13.675/18)',
    focusTopic: 'Regras de porte funcional das Guardas Municipais e integração no SUSP.',
    resourceIds: ['res-lei-10826', 'res-lei-13675']
  }
];

const JOINVILLE_UNITS: FocusUnit[] = [
  {
    subjectId: 'joinville',
    title: 'Fundação de Joinville e Colônia Dona Francisca',
    focusTopic: '9 de março de 1851, Barca Colon, imigração europeia e Sociedade Colonizadora.',
    resourceIds: ['res-pref-historia', 'res-ibge-joinville']
  },
  {
    subjectId: 'joinville',
    title: 'Ciclos Econômicos e Manchester Catarinense',
    focusTopic: 'Da economia da erva-mate à consolidação industrial e metalmecânica.',
    resourceIds: ['res-pref-historia', 'res-yt-joinville']
  },
  {
    subjectId: 'joinville',
    title: 'Geografia de Joinville: Relevo, Rios e Bairros',
    focusTopic: 'Serra do Mar, Bacia do Rio Cachoeira, Baía da Babitonga, clima e urbanização.',
    resourceIds: ['res-ibge-joinville', 'res-yt-joinville']
  },
  {
    subjectId: 'joinville',
    title: 'Atualidades de Joinville, SC e Brasil',
    focusTopic: 'Mobilidade, segurança cidadã, economia regional e fatos recentes de destaque.',
    resourceIds: ['res-agencia-brasil', 'res-pref-historia']
  }
];

const PORTUGUES_UNITS: FocusUnit[] = [
  {
    subjectId: 'portugues',
    title: 'Interpretação Textual, Coesão e Coerência',
    focusTopic: 'Ideia central, inferências, conectivos e reescrita no padrão Instituto AOCP.',
    resourceIds: ['res-kultivi-portugues', 'res-yt-aocp-pt']
  },
  {
    subjectId: 'portugues',
    title: 'Ortografia, Acentuação e Pontuação',
    focusTopic: 'Uso da vírgula, regras de acentuação e emprego de porquês/hífen.',
    resourceIds: ['res-todamateria-pt', 'res-kultivi-portugues']
  },
  {
    subjectId: 'portugues',
    title: 'Morfologia e Análise Sintática',
    focusTopic: 'Classes gramaticais, colocação pronominal e orações subordinadas.',
    resourceIds: ['res-kultivi-portugues', 'res-todamateria-pt']
  },
  {
    subjectId: 'portugues',
    title: 'Concordância, Regência e Crase',
    focusTopic: 'Casos clássicos de concordância verbal/nominal e regência com crase.',
    resourceIds: ['res-todamateria-pt', 'res-yt-aocp-pt']
  }
];

const MATEMATICA_UNITS: FocusUnit[] = [
  {
    subjectId: 'matematica',
    title: 'Razão, Proporção, Regra de Três e Porcentagem',
    focusTopic: 'Problemas práticos de matemática comercial, juros simples e medidas.',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    subjectId: 'matematica',
    title: 'Equações, Sistemas Lineares e Funções',
    focusTopic: 'Equações de 1º/2º grau, função afim, função quadrática e gráficos.',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    subjectId: 'matematica',
    title: 'Progressões (PA/PG) e Geometria Plana/Espacial',
    focusTopic: 'Termo geral de PA/PG, áreas, perímetros, volumes e Pitágoras.',
    resourceIds: ['res-khan-math', 'res-yt-aocp-mat']
  },
  {
    subjectId: 'matematica',
    title: 'Análise Combinatória, Probabilidade e Estatística',
    focusTopic: 'Contagem, arranjos, combinações, probabilidade e leitura de tabelas.',
    resourceIds: ['res-khan-math', 'res-pci-provas']
  }
];

export function buildStudySchedule(config: ScheduleConfig): StudyWeek[] {
  const weeks: StudyWeek[] = [];
  const totalMinutesPerDay = config.hoursPerDay * 60;
  const blockDuration = totalMinutesPerDay === 120 ? 60 : totalMinutesPerDay === 180 ? 60 : 60;
  const blocksPerDay = Math.floor(totalMinutesPerDay / blockDuration); // 2, 3, or 4 blocks per day

  // Weighted rotation aligned with Joinville GM exam weights (60% Específicos, 20% Joinville, 10% Português, 10% Matemática)
  const dailyTrackPattern: SubjectId[][] = [
    ['especificos', 'portugues', 'especificos', 'joinville'],
    ['especificos', 'joinville', 'matematica', 'especificos'],
    ['especificos', 'matematica', 'especificos', 'portugues'],
    ['especificos', 'joinville', 'portugues', 'especificos'],
    ['especificos', 'matematica', 'joinville', 'especificos'],
    ['joinville', 'especificos', 'portugues', 'matematica'],
    ['especificos', 'joinville', 'especificos', 'matematica']
  ];

  let specIdx = 0;
  let joiIdx = 0;
  let porIdx = 0;
  let matIdx = 0;

  for (let w = 1; w <= config.totalWeeks; w++) {
    const progressRatio = w / config.totalWeeks;
    let phaseTitle = 'Base Teórica e Lei Seca';
    let objective =
      'Construir domínio sólido nas legislações municipais e federais (60% da prova) e avançar nos fundamentos de Joinville, Português e Matemática.';

    if (progressRatio > 0.45 && progressRatio <= 0.78) {
      phaseTitle = 'Aprofundamento e Questões AOCP';
      objective =
        'Consolidar artigos mais cobrados com resolução intensiva de questões da banca Instituto AOCP e revisão espaçada semanal.';
    } else if (progressRatio > 0.78) {
      phaseTitle = 'Reta Final, Revisão Ativa e Simulados';
      objective =
        'Simulados cronometrados no formato de 35 questões, revisão dos erros e leitura acelerada da lei seca de Joinville.';
    }

    const days: StudyDay[] = [];

    for (let d = 0; d < config.daysPerWeek; d++) {
      const dayMeta = WEEK_DAYS_FULL[d];
      const blocks: StudyBlock[] = [];
      const isWeekendRevision = d === config.daysPerWeek - 1;

      if (isWeekendRevision) {
        // Revision + Practice day at the end of each week
        blocks.push({
          id: `w${w}-d${d}-b0`,
          subjectId: 'especificos',
          activityType: progressRatio > 0.75 ? 'Simulado' : 'Revisão Ativa',
          title:
            progressRatio > 0.75
              ? `Simulado Completo Cronometrado — Semana ${w}`
              : 'Revisão Semanal de Legislação + Caderno de Erros',
          focusTopic:
            progressRatio > 0.75
              ? '35 questões cronometradas (2h30) com análise detalhada dos erros em Específicos e Joinville.'
              : 'Releitura de marcações da Lei 13.022/14, LC 397/13, LC 266/08 e 20 questões de fixação.',
          durationMinutes: blockDuration,
          resourceIds: ['res-pci-provas', 'res-lei-13022', 'res-lc-397']
        });

        for (let b = 1; b < blocksPerDay; b++) {
          const sub: SubjectId = b === 1 ? 'joinville' : b === 2 ? 'portugues' : 'matematica';
          const titleMap: Record<SubjectId, string> = {
            especificos: 'Bateria de Questões — Direito e Legislação',
            joinville: 'Revisão de História/Geografia de Joinville e Atualidades',
            portugues: 'Bateria de Questões AOCP — Língua Portuguesa',
            matematica: 'Lista Prática — Matemática Básica e Problemas'
          };
          const focusMap: Record<SubjectId, string> = {
            especificos: 'Resolver 20 questões de concursos anteriores de Guarda Municipal.',
            joinville: 'Revisar linha do tempo de 1851, hidrografia e notícias da semana em SC.',
            portugues: 'Treinar 15 questões de interpretação textual, crase e concordância.',
            matematica: 'Resolver 10 exercícios cronometrados de porcentagem, razão e equações.'
          };
          const resMap: Record<SubjectId, string[]> = {
            especificos: ['res-pci-provas', 'res-instituto-aocp'],
            joinville: ['res-pref-historia', 'res-ibge-joinville', 'res-agencia-brasil'],
            portugues: ['res-yt-aocp-pt', 'res-todamateria-pt'],
            matematica: ['res-khan-math', 'res-yt-aocp-mat']
          };

          blocks.push({
            id: `w${w}-d${d}-b${b}`,
            subjectId: sub,
            activityType: b % 2 === 1 ? 'Revisão Ativa' : 'Questões Comentadas',
            title: titleMap[sub],
            focusTopic: focusMap[sub],
            durationMinutes: blockDuration,
            resourceIds: resMap[sub]
          });
        }
      } else {
        const pattern = dailyTrackPattern[d % dailyTrackPattern.length];
        for (let b = 0; b < blocksPerDay; b++) {
          const sub = pattern[b % pattern.length];
          let unit: FocusUnit;
          if (sub === 'especificos') {
            unit = SPECIFIC_UNITS[specIdx % SPECIFIC_UNITS.length];
            specIdx++;
          } else if (sub === 'joinville') {
            unit = JOINVILLE_UNITS[joiIdx % JOINVILLE_UNITS.length];
            joiIdx++;
          } else if (sub === 'portugues') {
            unit = PORTUGUES_UNITS[porIdx % PORTUGUES_UNITS.length];
            porIdx++;
          } else {
            unit = MATEMATICA_UNITS[matIdx % MATEMATICA_UNITS.length];
            matIdx++;
          }

          const activityType: StudyBlock['activityType'] =
            b === blocksPerDay - 1 && progressRatio > 0.35
              ? 'Questões Comentadas'
              : progressRatio > 0.78
              ? 'Revisão Ativa'
              : 'Teoria e Lei Seca';

          blocks.push({
            id: `w${w}-d${d}-b${b}`,
            subjectId: sub,
            activityType,
            title: unit.title,
            focusTopic: unit.focusTopic,
            durationMinutes: blockDuration,
            resourceIds: unit.resourceIds
          });
        }
      }

      days.push({
        dayIndex: d,
        dayName: dayMeta.dayName,
        shortDay: dayMeta.shortDay,
        blocks
      });
    }

    weeks.push({
      weekNumber: w,
      phaseTitle,
      objective,
      days
    });
  }

  return weeks;
}
