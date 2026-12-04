import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { SUBJECTS, type StudyWeek, type SubjectId } from '../data/joinvilleSyllabus';
import type { QuestionLogEntry } from './TafAndChecklist';

export interface ErrorNoteEntry {
  id: string;
  subjectId: SubjectId;
  title: string;
  content: string;
  dateLabel: string;
}

export interface ReviewCompletionMap {
  [blockId: string]: {
    completedAt: string;
    r24h?: boolean;
    r7d?: boolean;
    r30d?: boolean;
  };
}

interface PerformanceAndReviewProps {
  weeks: StudyWeek[];
  completedBlockIds: string[];
  reviewMap: ReviewCompletionMap;
  onToggleReviewCycle: (blockId: string, cycle: 'r24h' | 'r7d' | 'r30d') => void;
  questionLogs: QuestionLogEntry[];
  errorNotes: ErrorNoteEntry[];
  onAddNote: (subjectId: SubjectId, title: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export function PerformanceAndReview({
  weeks,
  completedBlockIds,
  reviewMap,
  onToggleReviewCycle,
  questionLogs,
  errorNotes,
  onAddNote,
  onDeleteNote
}: PerformanceAndReviewProps) {
  const [noteSubject, setNoteSubject] = useState<SubjectId>('especificos');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteError, setNoteError] = useState('');
  const [notesFilter, setNotesFilter] = useState<SubjectId | 'all'>('all');

  const blockLookup = useMemo(() => {
    const map = new Map<string, { title: string; subjectId: SubjectId; weekNumber: number }>();
    weeks.forEach((w) =>
      w.days.forEach((d) =>
        d.blocks.forEach((b) =>
          map.set(b.id, {
            title: b.title,
            subjectId: b.subjectId,
            weekNumber: w.weekNumber
          })
        )
      )
    );
    return map;
  }, [weeks]);

  const subjectMap = useMemo(() => new Map(SUBJECTS.map((s) => [s.id, s])), []);

  const performanceData = useMemo(() => {
    let weightedScore = 0;
    let subjectsWithData = 0;

    const breakdown = SUBJECTS.map((sub) => {
      const logs = questionLogs.filter((l) => l.subjectId === sub.id);
      const total = logs.reduce((acc, item) => acc + item.total, 0);
      const correct = logs.reduce((acc, item) => acc + item.correct, 0);
      const accuracy = total > 0 ? correct / total : null;
      const estimatedPoints = accuracy !== null ? accuracy * sub.maxPoints : null;

      if (estimatedPoints !== null) {
        weightedScore += estimatedPoints;
        subjectsWithData += 1;
      }

      return {
        ...sub,
        total,
        correct,
        accuracyPct: accuracy !== null ? Math.round(accuracy * 100) : null,
        estimatedPoints: estimatedPoints !== null ? Number(estimatedPoints.toFixed(1)) : null
      };
    });

    return {
      breakdown,
      weightedScore: Number(weightedScore.toFixed(1)),
      subjectsWithData
    };
  }, [questionLogs]);

  const completedReviewItems = useMemo(() => {
    return completedBlockIds
      .map((id) => {
        const meta = blockLookup.get(id);
        if (!meta) return null;
        const entry = reviewMap[id];
        return {
          blockId: id,
          ...meta,
          completedAt: entry?.completedAt ?? 'Concluído',
          r24h: Boolean(entry?.r24h),
          r7d: Boolean(entry?.r7d),
          r30d: Boolean(entry?.r30d)
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .slice(-8)
      .reverse();
  }, [completedBlockIds, blockLookup, reviewMap]);

  const filteredNotes = useMemo(() => {
    if (notesFilter === 'all') return errorNotes;
    return errorNotes.filter((n) => n.subjectId === notesFilter);
  }, [errorNotes, notesFilter]);

  const handleSubmitNote = (e: FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) {
      setNoteError('Preencha o título do ponto e sua anotação de revisão.');
      return;
    }
    setNoteError('');
    onAddNote(noteSubject, noteTitle.trim(), noteContent.trim());
    setNoteTitle('');
    setNoteContent('');
  };

  return (
    <section
      id="desempenho"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            Evolução real por peso do edital
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            Painel de Desempenho, Revisão Espaçada e Caderno de Erros
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            Acompanhe sua projeção de nota em 100 pontos conforme você resolve questões, controle os
            ciclos de revisão de 24h, 7 e 30 dias e registre pegadinhas da banca.
          </p>
        </div>

        {/* Weighted Score Projection Panel */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
            <div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Nota Projetada na Prova Objetiva (Baseada nos seus acertos reais)
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {performanceData.subjectsWithData > 0
                    ? `${performanceData.weightedScore} / 100 pts`
                    : 'Aguardando registros'}
                </span>
              </div>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Meta recomendada de competitividade: 75,0+ pontos ponderados
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {performanceData.breakdown.map((sub) => (
              <div
                key={sub.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {sub.shortName}
                  </span>
                  <span>Máx {sub.maxPoints} pts</span>
                </div>

                <div className="mt-2 font-mono text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {sub.estimatedPoints !== null ? `${sub.estimatedPoints} pts` : '—'}
                </div>

                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  {sub.accuracyPct !== null
                    ? `${sub.accuracyPct}% de acerto (${sub.correct}/${sub.total})`
                    : 'Resolva questões no simulado'}
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      (sub.accuracyPct ?? 0) >= 75
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : (sub.accuracyPct ?? 0) >= 50
                        ? 'bg-blue-700 dark:bg-blue-500'
                        : 'bg-amber-600 dark:bg-amber-500'
                    }`}
                    style={{ width: `${sub.accuracyPct ?? 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two Columns: Spaced Repetition & Error Notebook */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Spaced Repetition Tracker */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Revisão Espaçada (24h · 7d · 30d)
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Cada sessão marcada como concluída no cronograma aparece aqui para você controlar as
                3 revisões de fixação.
              </p>

              {completedReviewItems.length === 0 ? (
                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Nenhum bloco concluído no cronograma ainda.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Marque sua primeira aula como feita na Semana 1 para liberar a trilha de
                    revisões.
                  </p>
                </div>
              ) : (
                <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                  {completedReviewItems.map((item) => {
                    const sub = subjectMap.get(item.subjectId);
                    return (
                      <div key={item.blockId} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                              Semana {item.weekNumber} · {sub?.shortName} · Concluído em{' '}
                              {item.completedAt}
                            </div>
                            <div className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {item.title}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {(
                              [
                                { key: 'r24h', label: '24h', done: item.r24h },
                                { key: 'r7d', label: '7d', done: item.r7d },
                                { key: 'r30d', label: '30d', done: item.r30d }
                              ] as const
                            ).map((cycle) => (
                              <button
                                key={cycle.key}
                                type="button"
                                onClick={() => onToggleReviewCycle(item.blockId, cycle.key)}
                                className={`inline-flex min-h-[34px] items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                  cycle.done
                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`}
                              >
                                {cycle.done ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                                )}
                                <span>{cycle.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Caderno de Erros */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Caderno de Erros e Pegadinhas
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Anote artigos de lei ou regras gramaticais que exigem atenção antes da prova.
                  </p>
                </div>
                <select
                  aria-label="Filtrar anotações por matéria"
                  value={notesFilter}
                  onChange={(e) => setNotesFilter(e.target.value as SubjectId | 'all')}
                  className="min-h-[36px] rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 focus:border-blue-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-500"
                >
                  <option value="all">Todas ({errorNotes.length})</option>
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <form
                onSubmit={handleSubmitNote}
                className="mt-4 space-y-3 border-b border-slate-200 pb-5 dark:border-slate-800"
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="note-subject" className="sr-only">
                      Matéria
                    </label>
                    <select
                      id="note-subject"
                      value={noteSubject}
                      onChange={(e) => setNoteSubject(e.target.value as SubjectId)}
                      className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="note-title" className="sr-only">
                      Assunto ou Artigo
                    </label>
                    <input
                      id="note-title"
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="Ex: Art. 13 Lei 13.022 — Corregedoria (>50 ou armada)"
                      className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <textarea
                    rows={2}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="O que não posso esquecer na hora da prova..."
                    aria-label="Conteúdo da anotação"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Salvar nota</span>
                  </button>
                </div>

                {noteError && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-400" role="alert">
                    {noteError}
                  </p>
                )}
              </form>

              <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                {filteredNotes.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Nenhuma anotação salva ainda. Você pode escrever aqui ou clicar em &ldquo;Enviar
                    ao Caderno de Erros&rdquo; ao responder o simulado.
                  </p>
                ) : (
                  filteredNotes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-blue-700 dark:text-blue-400">
                              {subjectMap.get(note.subjectId)?.shortName}
                            </span>{' '}
                            · {note.dateLabel}
                          </div>
                          <h4 className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                            {note.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label="Excluir anotação"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white hover:text-red-700 dark:hover:bg-slate-800 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {note.content}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
