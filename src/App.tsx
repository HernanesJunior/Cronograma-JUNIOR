import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ArrowDownRight, Sun, Moon } from 'lucide-react';
import {
  SUBJECTS,
  SYLLABUS_TOPICS,
  buildStudySchedule,
  type ScheduleConfig,
  type SubjectId
} from './data/joinvilleSyllabus';
import { TopBar } from './components/TopBar';
import { ScheduleSection } from './components/ScheduleSection';
import { SyllabusMatrix } from './components/SyllabusMatrix';
import { FreeResourcesHub } from './components/FreeResourcesHub';
import { SimuladoSection } from './components/SimuladoSection';
import {
  PerformanceAndReview,
  type ErrorNoteEntry,
  type ReviewCompletionMap
} from './components/PerformanceAndReview';
import {
  TafAndChecklist,
  type QuestionLogEntry,
  type TafLogEntry
} from './components/TafAndChecklist';
import { ConfigModal } from './components/ConfigModal';

const STORAGE_KEYS = {
  config: 'gm_joinville_config_v1',
  blocks: 'gm_joinville_blocks_v1',
  topics: 'gm_joinville_topics_v1',
  logs: 'gm_joinville_logs_v1',
  reviews: 'gm_joinville_reviews_v1',
  notes: 'gm_joinville_notes_v1',
  taf: 'gm_joinville_taf_v1',
  examDate: 'gm_joinville_exam_date_v1',
  theme: 'gm_joinville_theme_v1'
};

const DEFAULT_CONFIG: ScheduleConfig = {
  totalWeeks: 8,
  hoursPerDay: 3,
  daysPerWeek: 6
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>(STORAGE_KEYS.theme, 'dark')
  );
  const [config, setConfig] = useState<ScheduleConfig>(() =>
    readStorage<ScheduleConfig>(STORAGE_KEYS.config, DEFAULT_CONFIG)
  );
  const [examDate, setExamDate] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.examDate, '')
  );
  const [completedBlockIds, setCompletedBlockIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.blocks, [])
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.topics, [])
  );
  const [questionLogs, setQuestionLogs] = useState<QuestionLogEntry[]>(() =>
    readStorage<QuestionLogEntry[]>(STORAGE_KEYS.logs, [])
  );
  const [reviewMap, setReviewMap] = useState<ReviewCompletionMap>(() =>
    readStorage<ReviewCompletionMap>(STORAGE_KEYS.reviews, {})
  );
  const [errorNotes, setErrorNotes] = useState<ErrorNoteEntry[]>(() =>
    readStorage<ErrorNoteEntry[]>(STORAGE_KEYS.notes, [])
  );
  const [tafLogs, setTafLogs] = useState<TafLogEntry[]>(() =>
    readStorage<TafLogEntry[]>(STORAGE_KEYS.taf, [])
  );

  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);
  const [heroImageError, setHeroImageError] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.examDate, JSON.stringify(examDate));
  }, [examDate]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.blocks, JSON.stringify(completedBlockIds));
  }, [completedBlockIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.topics, JSON.stringify(completedTopicIds));
  }, [completedTopicIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(questionLogs));
  }, [questionLogs]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviewMap));
  }, [reviewMap]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(errorNotes));
  }, [errorNotes]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.taf, JSON.stringify(tafLogs));
  }, [tafLogs]);

  const weeks = useMemo(() => buildStudySchedule(config), [config]);

  useEffect(() => {
    if (selectedWeek > config.totalWeeks) {
      setSelectedWeek(1);
    }
  }, [config.totalWeeks, selectedWeek]);

  const totalScheduleBlocks = useMemo(
    () => weeks.reduce((acc, w) => acc + w.days.reduce((dAcc, d) => dAcc + d.blocks.length, 0), 0),
    [weeks]
  );

  const completedScheduleBlocks = useMemo(() => {
    const validIds = new Set<string>();
    weeks.forEach((w) => w.days.forEach((d) => d.blocks.forEach((b) => validIds.add(b.id))));
    return completedBlockIds.filter((id) => validIds.has(id)).length;
  }, [weeks, completedBlockIds]);

  const schedulePct =
    totalScheduleBlocks > 0
      ? Math.round((completedScheduleBlocks / totalScheduleBlocks) * 100)
      : 0;

  const totalQuestionsDone = useMemo(
    () => questionLogs.reduce((acc, item) => acc + item.total, 0),
    [questionLogs]
  );
  const totalQuestionsCorrect = useMemo(
    () => questionLogs.reduce((acc, item) => acc + item.correct, 0),
    [questionLogs]
  );

  const projectedScore = useMemo(() => {
    let score = 0;
    let hasAny = false;
    SUBJECTS.forEach((sub) => {
      const logs = questionLogs.filter((l) => l.subjectId === sub.id);
      const total = logs.reduce((acc, i) => acc + i.total, 0);
      const correct = logs.reduce((acc, i) => acc + i.correct, 0);
      if (total > 0) {
        hasAny = true;
        score += (correct / total) * sub.maxPoints;
      }
    });
    return hasAny ? Number(score.toFixed(1)) : null;
  }, [questionLogs]);

  const daysUntilExam = useMemo(() => {
    if (!examDate) return null;
    const target = new Date(`${examDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays;
  }, [examDate]);

  const formatToday = () =>
    new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' }).format(new Date());

  const handleToggleBlock = (blockId: string) => {
    const isCurrentlyDone = completedBlockIds.includes(blockId);
    setCompletedBlockIds((prev) =>
      isCurrentlyDone ? prev.filter((id) => id !== blockId) : [...prev, blockId]
    );
    if (!isCurrentlyDone) {
      setReviewMap((prev) => ({
        ...prev,
        [blockId]: prev[blockId] ?? { completedAt: formatToday() }
      }));
    }
  };

  const handleToggleReviewCycle = (blockId: string, cycle: 'r24h' | 'r7d' | 'r30d') => {
    setReviewMap((prev) => {
      const existing = prev[blockId] ?? { completedAt: formatToday() };
      return {
        ...prev,
        [blockId]: {
          ...existing,
          [cycle]: !existing[cycle]
        }
      };
    });
  };

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleAddLog = (entry: Omit<QuestionLogEntry, 'id' | 'dateLabel'>) => {
    setQuestionLogs((prev) => [
      {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        dateLabel: formatToday()
      },
      ...prev
    ]);
  };

  const handleRecordSimulado = (subjectId: SubjectId, correct: number, total: number) => {
    handleAddLog({ subjectId, correct, total });
  };

  const handleDeleteLog = (id: string) => {
    setQuestionLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddNote = (subjectId: SubjectId, title: string, content: string) => {
    setErrorNotes((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        subjectId,
        title,
        content,
        dateLabel: formatToday()
      },
      ...prev
    ]);
  };

  const handleDeleteNote = (id: string) => {
    setErrorNotes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddTafLog = (entry: Omit<TafLogEntry, 'id' | 'dateLabel'>) => {
    setTafLogs((prev) => [
      {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        dateLabel: formatToday()
      },
      ...prev
    ]);
  };

  const handleDeleteTafLog = (id: string) => {
    setTafLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'Cronograma JUNIOR',
      exportedAt: new Date().toISOString(),
      config,
      examDate,
      completedBlockIds,
      completedTopicIds,
      questionLogs,
      reviewMap,
      errorNotes,
      tafLogs
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cronograma-junior-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object') return false;
      if (parsed.config) setConfig(parsed.config);
      if (typeof parsed.examDate === 'string') setExamDate(parsed.examDate);
      if (Array.isArray(parsed.completedBlockIds)) setCompletedBlockIds(parsed.completedBlockIds);
      if (Array.isArray(parsed.completedTopicIds)) setCompletedTopicIds(parsed.completedTopicIds);
      if (Array.isArray(parsed.questionLogs)) setQuestionLogs(parsed.questionLogs);
      if (parsed.reviewMap && typeof parsed.reviewMap === 'object') setReviewMap(parsed.reviewMap);
      if (Array.isArray(parsed.errorNotes)) setErrorNotes(parsed.errorNotes);
      if (Array.isArray(parsed.tafLogs)) setTafLogs(parsed.tafLogs);
      return true;
    } catch {
      return false;
    }
  };

  const handleResetProgress = () => {
    setCompletedBlockIds([]);
    setCompletedTopicIds([]);
    setQuestionLogs([]);
    setReviewMap({});
    setErrorNotes([]);
    setTafLogs([]);
    setExamDate('');
  };

  return (
    <div
      id="topo"
      className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      <TopBar onOpenConfig={() => setIsConfigOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 print:hidden">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                  Cronograma JUNIOR · Concurso Guarda Municipal de Joinville (SC)
                  {daysUntilExam !== null && daysUntilExam >= 0
                    ? ` · Faltam ${daysUntilExam} dias para a prova`
                    : ''}
                </p>

                <div
                  role="group"
                  aria-label="Alternar tema claro ou escuro"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === 'light'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>Claro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>Escuro</span>
                  </button>
                </div>
              </div>

              <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl lg:text-5xl text-balance">
                Cronograma JUNIOR — Guarda Municipal de Joinville
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Trilha semanal ponderada pelo edital, simulado comentado estilo Instituto AOCP,
                revisão espaçada, caderno de erros, diário do TAF e links 100% gratuitos.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#cronograma"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                >
                  <span>Começar Semana {selectedWeek}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#simulado"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Fazer Simulado Comentado</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                {!heroImageError ? (
                  <img
                    src="/src/assets/images/joinville_study_editorial_1796415639174.jpg"
                    alt="Mesa de estudos com Constituição Federal aberta e vista urbana diurna"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-6 text-center dark:from-slate-900 dark:to-slate-800">
                    <BookOpen className="h-10 w-10 text-blue-700 dark:text-blue-400" />
                    <p className="mt-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Cronograma JUNIOR
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Lei 13.022/14 · LC 397/13 · LC 266/08 · História e Geografia de Joinville
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width KPI Strip */}
          <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            <div className="p-5">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Progresso do Plano
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {schedulePct}%
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {completedScheduleBlocks}/{totalScheduleBlocks} blocos feitos
              </div>
            </div>

            <div className="p-5">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Nota Projetada
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {projectedScore !== null ? `${projectedScore}/100` : '—'}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {totalQuestionsDone > 0
                  ? `${totalQuestionsCorrect}/${totalQuestionsDone} acertos (${Math.round(
                      (totalQuestionsCorrect / totalQuestionsDone) * 100
                    )}%)`
                  : 'Responda ao simulado abaixo'}
              </div>
            </div>

            <div className="p-5">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Edital Verticalizado
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {completedTopicIds.length}/{SYLLABUS_TOPICS.length}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {config.hoursPerDay}h/dia · {config.totalWeeks} semanas
              </div>
            </div>

            <div className="p-5">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {daysUntilExam !== null ? 'Contagem para a Prova' : 'Treinos do TAF'}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {daysUntilExam !== null
                  ? daysUntilExam >= 0
                    ? `${daysUntilExam} dias`
                    : 'Prova realizada'
                  : `${tafLogs.length} treinos`}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {tafLogs[0]
                  ? `Último: ${tafLogs[0].runMeters}m · ${tafLogs[0].pushUps} flex`
                  : `${errorNotes.length} notas no caderno de erros`}
              </div>
            </div>
          </div>
        </section>

        <ScheduleSection
          weeks={weeks}
          completedBlockIds={completedBlockIds}
          onToggleBlock={handleToggleBlock}
          selectedWeek={selectedWeek}
          onSelectWeek={setSelectedWeek}
        />

        <SimuladoSection
          onRecordResult={handleRecordSimulado}
          onAddErrorNote={handleAddNote}
        />

        <PerformanceAndReview
          weeks={weeks}
          completedBlockIds={completedBlockIds}
          reviewMap={reviewMap}
          onToggleReviewCycle={handleToggleReviewCycle}
          questionLogs={questionLogs}
          errorNotes={errorNotes}
          onAddNote={handleAddNote}
          onDeleteNote={handleDeleteNote}
        />

        <SyllabusMatrix
          completedTopicIds={completedTopicIds}
          onToggleTopic={handleToggleTopic}
        />

        <FreeResourcesHub />

        <TafAndChecklist
          questionLogs={questionLogs}
          onAddLog={handleAddLog}
          onDeleteLog={handleDeleteLog}
          tafLogs={tafLogs}
          onAddTafLog={handleAddTafLog}
          onDeleteTafLog={handleDeleteTafLog}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            Cronograma JUNIOR · Concurso Guarda Municipal de Joinville (SC). Baseado no Edital nº
            004/2019-SGP e legislação municipal vigente.
          </p>
          <button
            type="button"
            onClick={() => setIsConfigOpen(true)}
            className="text-left font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 sm:text-right cursor-pointer"
          >
            Ajustar ritmo, tema, data da prova ou backup
          </button>
        </div>
      </footer>

      <ConfigModal
        isOpen={isConfigOpen}
        config={config}
        examDate={examDate}
        theme={theme}
        onChangeTheme={setTheme}
        onClose={() => setIsConfigOpen(false)}
        onSaveConfig={(next, nextDate) => {
          setConfig(next);
          setExamDate(nextDate);
        }}
        onResetProgress={handleResetProgress}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />
    </div>
  );
}
