import { useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { SUBJECTS, TAF_STAGES, type SubjectId } from '../data/joinvilleSyllabus';

export interface QuestionLogEntry {
  id: string;
  subjectId: SubjectId;
  correct: number;
  total: number;
  dateLabel: string;
}

export interface TafLogEntry {
  id: string;
  dateLabel: string;
  runMeters: number;
  pushUps: number;
  sitUps: number;
}

interface TafAndChecklistProps {
  questionLogs: QuestionLogEntry[];
  onAddLog: (entry: Omit<QuestionLogEntry, 'id' | 'dateLabel'>) => void;
  onDeleteLog: (id: string) => void;
  tafLogs: TafLogEntry[];
  onAddTafLog: (entry: Omit<TafLogEntry, 'id' | 'dateLabel'>) => void;
  onDeleteTafLog: (id: string) => void;
}

export function TafAndChecklist({
  questionLogs,
  onAddLog,
  onDeleteLog,
  tafLogs,
  onAddTafLog,
  onDeleteTafLog
}: TafAndChecklistProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>('especificos');
  const [totalInput, setTotalInput] = useState('20');
  const [correctInput, setCorrectInput] = useState('15');
  const [errorMsg, setErrorMsg] = useState('');

  const [runInput, setRunInput] = useState('2200');
  const [pushInput, setPushInput] = useState('24');
  const [sitInput, setSitInput] = useState('35');
  const [tafError, setTafError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const total = Number(totalInput);
    const correct = Number(correctInput);
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(correct) || correct < 0) {
      setErrorMsg('Informe números válidos para questões resolvidas e acertos.');
      return;
    }
    if (correct > total) {
      setErrorMsg('O número de acertos não pode ser maior que o total resolvido.');
      return;
    }
    setErrorMsg('');
    onAddLog({ subjectId, total, correct });
  };

  const handleSubmitTaf = (e: FormEvent) => {
    e.preventDefault();
    const runMeters = Number(runInput);
    const pushUps = Number(pushInput);
    const sitUps = Number(sitInput);
    if (
      !Number.isFinite(runMeters) ||
      runMeters < 0 ||
      !Number.isFinite(pushUps) ||
      pushUps < 0 ||
      !Number.isFinite(sitUps) ||
      sitUps < 0
    ) {
      setTafError('Informe valores numéricos válidos para o treino físico.');
      return;
    }
    setTafError('');
    onAddTafLog({ runMeters, pushUps, sitUps });
  };

  const latestTaf = tafLogs[0];

  const subjectSummary = SUBJECTS.map((sub) => {
    const entries = questionLogs.filter((l) => l.subjectId === sub.id);
    const total = entries.reduce((acc, item) => acc + item.total, 0);
    const correct = entries.reduce((acc, item) => acc + item.correct, 0);
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { ...sub, total, correct, pct };
  });

  return (
    <section
      id="taf"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Stages & TAF Physical Diary */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                Preparação completa além da prova objetiva
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
                Etapas do Concurso e Diário de Treino para o TAF
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
                O concurso da Guarda Municipal de Joinville possui fases eliminatórias após a prova
                escrita. Acompanhe suas marcas físicas e mantenha a constância semanal.
              </p>
            </div>

            {/* Physical TAF Diary */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Registro de Evolução Física (TAF)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    Referência típica de editais de GM: 2.400m (12 min) · 25+ flexões · 35+
                    abdominais
                  </p>
                </div>
                {latestTaf && (
                  <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    Último: {latestTaf.runMeters}m · {latestTaf.pushUps} flex · {latestTaf.sitUps}{' '}
                    abd
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmitTaf} className="mt-4 grid gap-3 sm:grid-cols-4">
                <div>
                  <label
                    htmlFor="taf-run"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Corrida 12m (m)
                  </label>
                  <input
                    id="taf-run"
                    type="number"
                    min={0}
                    max={6000}
                    value={runInput}
                    onChange={(e) => setRunInput(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="taf-push"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Flexões (rep)
                  </label>
                  <input
                    id="taf-push"
                    type="number"
                    min={0}
                    max={200}
                    value={pushInput}
                    onChange={(e) => setPushInput(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="taf-sit"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Abdominais (rep)
                  </label>
                  <input
                    id="taf-sit"
                    type="number"
                    min={0}
                    max={200}
                    value={sitInput}
                    onChange={(e) => setSitInput(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Registrar</span>
                  </button>
                </div>
              </form>

              {tafError && (
                <p className="mt-2 text-xs font-medium text-red-700 dark:text-red-400" role="alert">
                  {tafError}
                </p>
              )}

              {tafLogs.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {tafLogs.slice(0, 4).map((entry) => (
                      <li
                        key={entry.id}
                        className="flex items-center justify-between gap-3 py-2 text-xs"
                      >
                        <div className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                          <span className="font-sans font-medium text-slate-500 dark:text-slate-400">
                            {entry.dateLabel}
                          </span>{' '}
                          · {entry.runMeters}m em 12min · {entry.pushUps} flexões · {entry.sitUps}{' '}
                          abdominais
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteTafLog(entry.id)}
                          aria-label="Excluir treino do TAF"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-red-700 dark:hover:bg-slate-800 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {TAF_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {stage.stage}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {stage.criteria}
                  </p>
                  <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    Orientação prática: {stage.preparationTip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: External Question Bank Accuracy Log */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Lançar Bateria de Questões Externa
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Além do simulado interno, registre aqui suas baterias resolvidas no PCI Concursos ou
                provas anteriores da banca AOCP.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="log-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Matéria praticada
                  </label>
                  <select
                    id="log-subject"
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="log-total"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Questões feitas
                    </label>
                    <input
                      id="log-total"
                      type="number"
                      min={1}
                      max={200}
                      value={totalInput}
                      onChange={(e) => setTotalInput(e.target.value)}
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="log-correct"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Acertos
                    </label>
                    <input
                      id="log-correct"
                      type="number"
                      min={0}
                      max={200}
                      value={correctInput}
                      onChange={(e) => setCorrectInput(e.target.value)}
                      className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-700 dark:text-red-400" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Registrar Bateria</span>
                </button>
              </form>

              {/* Performance Breakdown */}
              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Taxa de Acerto por Matéria
                </h4>
                <div className="mt-3 space-y-3">
                  {subjectSummary.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {item.shortName}
                        </span>
                        <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                          {item.total > 0
                            ? `${item.correct}/${item.total} (${item.pct}%)`
                            : 'Sem registros'}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            item.pct >= 75
                              ? 'bg-emerald-600 dark:bg-emerald-500'
                              : item.pct >= 50
                              ? 'bg-blue-700 dark:bg-blue-500'
                              : 'bg-amber-600 dark:bg-amber-500'
                          }`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Logs */}
              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Histórico de Baterias
                </h4>
                {questionLogs.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Nenhuma bateria registrada ainda. Responda ao simulado acima ou lance os
                    acertos dos seus cadernos em PDF.
                  </p>
                ) : (
                  <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                    {questionLogs.slice(0, 6).map((entry) => {
                      const sub = SUBJECTS.find((s) => s.id === entry.subjectId);
                      const pct = Math.round((entry.correct / entry.total) * 100);
                      return (
                        <li
                          key={entry.id}
                          className="flex items-center justify-between gap-2 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-medium text-slate-800 dark:text-slate-200">
                              {sub?.shortName}
                            </div>
                            <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                              {entry.dateLabel} · {entry.correct}/{entry.total} acertos ({pct}%)
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteLog(entry.id)}
                            aria-label="Excluir registro"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-700 dark:hover:bg-slate-800 dark:hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
