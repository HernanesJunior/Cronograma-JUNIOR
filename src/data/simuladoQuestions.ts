import type { SubjectId } from './joinvilleSyllabus';

export interface SimuladoQuestion {
  id: string;
  subjectId: SubjectId;
  topicTag: string;
  statement: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const SIMULADO_QUESTIONS: SimuladoQuestion[] = [
  {
    id: 'q-esp-1',
    subjectId: 'especificos',
    topicTag: 'Lei nº 13.022/2014 · Competências',
    statement:
      'Nos termos da Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), NÃO constitui princípio mínimo de atuação das guardas municipais:',
    options: [
      'A) Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.',
      'B) Preservação da vida, redução do sofrimento e diminuição das perdas.',
      'C) Patrulhamento preventivo.',
      'D) Atividade ostensiva de polícia judiciária e investigação criminal exclusiva.',
      'E) Uso progressivo da força.'
    ],
    correctIndex: 3,
    explanation:
      'O Art. 3º da Lei nº 13.022/2014 lista como princípios mínimos: proteção dos direitos humanos fundamentais, preservação da vida, patrulhamento preventivo, compromisso com a evolução social da comunidade e uso progressivo da força. Polícia judiciária e investigação criminal exclusiva pertencem às Polícias Civil e Federal (Art. 144 da CF/88).'
  },
  {
    id: 'q-esp-2',
    subjectId: 'especificos',
    topicTag: 'Lei nº 13.022/2014 · Controle',
    statement:
      'De acordo com o Art. 13 da Lei nº 13.022/2014, o funcionamento das guardas municipais será acompanhado por órgãos próprios, permanentes, autônomos e com atribuições de fiscalização, investigação e auditoria, mediante controle interno por corregedoria naquelas com efetivo superior a:',
    options: [
      'A) 20 servidores ou em todas que utilizarem arma de fogo.',
      'B) 50 servidores ou em todas que utilizarem arma de fogo.',
      'C) 100 servidores, independentemente do porte de arma.',
      'D) 30 servidores, dispensada caso haja ouvidoria municipal.',
      'E) 150 servidores, conforme regulamento do prefeito.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme o Art. 13, inciso I, da Lei nº 13.022/2014, o controle interno é exercido por corregedoria naquelas com efetivo superior a 50 (cinquenta) servidores da guarda e em todas as que utilizam arma de fogo, para apurar as infrações disciplinares atribuídas aos integrantes de seu quadro.'
  },
  {
    id: 'q-esp-3',
    subjectId: 'especificos',
    topicTag: 'LC nº 397/2013 · GM Joinville',
    statement:
      'No município de Joinville, a Guarda Municipal foi criada pela Lei Complementar nº 397/2013 como instituição de caráter civil, uniformizada e armada conforme previsto em lei, vinculada administrativamente:',
    options: [
      'A) À Secretaria da Fazenda do Município.',
      'B) À Polícia Militar de Santa Catarina.',
      'C) À Secretaria de Proteção Civil e Segurança Pública (SEPROT) ou órgão equivalente de segurança municipal.',
      'D) Exclusivamente à Câmara de Vereadores de Joinville.',
      'E) Ao Ministério Público Estadual.'
    ],
    correctIndex: 2,
    explanation:
      'A Guarda Municipal de Joinville integra a estrutura do Poder Executivo Municipal vinculada à pasta de Proteção Civil e Segurança Pública (SEPROT), atuando na proteção de bens, serviços, instalações e patrulhamento preventivo municipal.'
  },
  {
    id: 'q-esp-4',
    subjectId: 'especificos',
    topicTag: 'LC nº 266/2008 · Estatuto Servidores Joinville',
    statement:
      'Segundo as regras gerais do regime estatutário aplicável aos servidores públicos municipais de Joinville (LC nº 266/2008) em consonância com a Constituição Federal, a estabilidade do servidor nomeado para cargo de provimento efetivo ocorre após:',
    options: [
      'A) 1 ano de efetivo exercício, dispensada avaliação.',
      'B) 2 anos de efetivo exercício e aprovação automática.',
      'C) 3 anos de efetivo exercício, mediante avaliação especial de desempenho.',
      'D) 5 anos de exercício contínuo no mesmo órgão.',
      'E) A conclusão do curso de formação, independentemente de prazo.'
    ],
    correctIndex: 2,
    explanation:
      'Tanto o Art. 41 da Constituição Federal quanto o regime estatutário de Joinville fixam o estágio probatório em 3 (três) anos de efetivo exercício, sendo condição obrigatória para aquisição da estabilidade a aprovação em avaliação especial de desempenho.'
  },
  {
    id: 'q-esp-5',
    subjectId: 'especificos',
    topicTag: 'Direito Penal · Crimes contra a Administração',
    statement:
      'O funcionário público que exige, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, pratica o crime de:',
    options: [
      'A) Peculato.',
      'B) Corrupção passiva.',
      'C) Prevaricação.',
      'D) Concussão.',
      'E) Advocacia administrativa.'
    ],
    correctIndex: 3,
    explanation:
      'A palavra-chave do Art. 316 do Código Penal (Concussão) é EXIGIR vantagem indevida. Já na Corrupção Passiva (Art. 317), os verbos são solicitar, receber ou aceitar promessa de vantagem.'
  },
  {
    id: 'q-esp-6',
    subjectId: 'especificos',
    topicTag: 'Direito Constitucional · Art. 144 CF/88',
    statement:
      'Nos termos do Art. 5º, inciso XI, da Constituição Federal, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, SALVO:',
    options: [
      'A) Durante o dia ou à noite, em caso de flagrante delito, desastre, ou para prestar socorro.',
      'B) Por determinação judicial, inclusive durante o período noturno.',
      'C) Por ordem de autoridade administrativa municipal, a qualquer hora.',
      'D) Apenas no período noturno em caso de investigação preliminar.',
      'E) Mediante simples suspeita de infração administrativa de trânsito.'
    ],
    correctIndex: 0,
    explanation:
      'Art. 5º, XI da CF/88: ninguém pode penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro (a qualquer hora do dia ou da noite), ou, durante o dia, por determinação judicial.'
  },
  {
    id: 'q-joi-1',
    subjectId: 'joinville',
    topicTag: 'História de Joinville · Fundação',
    statement:
      'A fundação da Colônia Dona Francisca, que deu origem ao município de Joinville, ocorreu oficialmente em 9 de março de 1851 com a chegada dos primeiros imigrantes europeus a bordo da embarcação:',
    options: [
      'A) Navio São Pedro.',
      'B) Barca Colon.',
      'C) Fragata Princesa Isabel.',
      'D) Galeão Santa Catarina.',
      'E) Vapor Dona Francisca.'
    ],
    correctIndex: 1,
    explanation:
      'Em 9 de março de 1851, aportaram na região os primeiros imigrantes (alemães, suíços e noruegueses) trazidos pela Barca Colon, consolidando a Colônia Dona Francisca, vinculada ao dote da Princesa Francisca Carolina e do Príncipe de Joinville.'
  },
  {
    id: 'q-joi-2',
    subjectId: 'joinville',
    topicTag: 'Geografia de Joinville · Hidrografia',
    statement:
      'Sobre a geografia física e hidrográfica de Joinville, assinale a alternativa correta:',
    options: [
      'A) O município localiza-se no Planalto Serrano Catarinense, sem influência costeira.',
      'B) O principal rio que corta a área central urbana de Joinville é o Rio Cachoeira, desaguando na Lagoa do Saguaçu / Baía da Babitonga.',
      'C) A cidade faz divisa direta com o estado do Rio Grande do Sul.',
      'D) O clima predominante é semiárido de altitude.',
      'E) O município não possui acesso à rodovia federal BR-101.'
    ],
    correctIndex: 1,
    explanation:
      'Joinville situa-se no Litoral Norte Catarinense, entre a Serra do Mar e a Baía da Babitonga. O Rio Cachoeira nasce na zona norte e atravessa a região central urbana até desaguar na Lagoa do Saguaçu, conectada à Baía da Babitonga.'
  },
  {
    id: 'q-joi-3',
    subjectId: 'joinville',
    topicTag: 'História e Economia · Ciclos Econômicos',
    statement:
      'Joinville recebeu historicamente a denominação de "Manchester Catarinense" em razão:',
    options: [
      'A) Da predominância exclusiva da mineração de carvão no século XIX.',
      'B) Do intenso processo de industrialização, com destaque inicial para os setores têxtil e metalmecânico.',
      'C) Da construção de ferrovias de alta velocidade para a capital do país.',
      'D) Da produção cafeeira em larga escala na Serra Dona Francisca.',
      'E) Da instalação de usinas hidrelétricas no centro urbano.'
    ],
    correctIndex: 1,
    explanation:
      'Assim como Manchester na Inglaterra foi símbolo da industrialização têxtil e fabril, Joinville destacou-se no século XX pela força de suas indústrias têxteis, metalúrgicas, mecânicas e de fundição.'
  },
  {
    id: 'q-por-1',
    subjectId: 'portugues',
    topicTag: 'Crase e Regência',
    statement:
      'Assinale a alternativa em que o uso do sinal indicativo de crase está rigorosamente CORRETO:',
    options: [
      'A) Os guardas municipais dirigiram-se à pé até a praça central.',
      'B) O regulamento refere-se à todos os servidores em estágio probatório.',
      'C) A equipe retornou à corporação às dezessete horas.',
      'D) Entregamos o relatório à ela antes da reunião.',
      'E) Começou à chover durante o patrulhamento preventivo.'
    ],
    correctIndex: 2,
    explanation:
      'Na alternativa C, "retornou à corporação" tem preposição "a" exigida por retornar + artigo "a" de corporação; e "às dezessete horas" indica hora determinada (crase obrigatória). Não se usa crase antes de palavra masculina (pé), pronome indefinido (todos), pronome pessoal (ela) ou verbo (chover).'
  },
  {
    id: 'q-por-2',
    subjectId: 'portugues',
    topicTag: 'Concordância Verbal',
    statement:
      'De acordo com a norma-padrão da Língua Portuguesa, assinale a frase com concordância verbal CORRETA:',
    options: [
      'A) Haviam muitos candidatos aguardando a abertura dos portões.',
      'B) Fazem três meses que o novo edital começou a ser preparado.',
      'C) Precisa-se de novos agentes para a proteção dos parques públicos.',
      'D) Aluga-se viaturas adaptadas para patrulhamento escolar.',
      'E) Deve existir soluções mais rápidas para o trânsito local.'
    ],
    correctIndex: 2,
    explanation:
      'Em "Precisa-se de novos agentes", o verbo "precisar" é transitivo indireto com índice de indeterminação do sujeito ("se"), devendo ficar obrigatoriamente na 3ª pessoa do singular. "Haver" (sentido de existir) e "Fazer" (tempo decorrido) são impessoais (ficam no singular). Em D e E, os verbos deveriam concordar com "viaturas" e "soluções" no plural.'
  },
  {
    id: 'q-mat-1',
    subjectId: 'matematica',
    topicTag: 'Porcentagem e Regra de Três',
    statement:
      'Em um simulado da Guarda Municipal de Joinville com 35 questões, um candidato acertou 28 questões. Qual foi o percentual de acertos desse candidato?',
    options: [
      'A) 70%',
      'B) 75%',
      'C) 80%',
      'D) 82%',
      'E) 85%'
    ],
    correctIndex: 2,
    explanation:
      'Dividindo 28 por 35: 28 / 35 = 4 / 5 = 0,80, o que corresponde a 80% de aproveitamento.'
  },
  {
    id: 'q-mat-2',
    subjectId: 'matematica',
    topicTag: 'Regra de Três Composta / Proporção',
    statement:
      'Uma equipe de 4 guardas realiza a ronda completa de um parque municipal em 6 horas. Mantendo o mesmo ritmo de trabalho, em quanto tempo 6 guardas realizariam a mesma ronda?',
    options: [
      'A) 3 horas.',
      'B) 4 horas.',
      'C) 4,5 horas.',
      'D) 5 horas.',
      'E) 9 horas.'
    ],
    correctIndex: 1,
    explanation:
      'As grandezas são inversamente proporcionais (mais guardas, menos tempo): 4 × 6 = 6 × T → 24 = 6T → T = 4 horas.'
  }
];
